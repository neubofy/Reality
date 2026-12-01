package com.neubofy.reality.utils

import android.content.Context
import android.util.Base64
import java.security.MessageDigest
import java.security.SecureRandom
import javax.crypto.Cipher
import javax.crypto.SecretKey
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.PBEKeySpec
import javax.crypto.spec.SecretKeySpec

/**
 * Zero-Backend Backup Encryption (AES-256-GCM + PBKDF2-HMAC-SHA256).
 *
 * Uses a user-configured backup passphrase stored locally in SecurePreferences
 * ("reality_encryption_prefs").
 *
 * Format v2: "ENC2:<saltBase64>:<ivBase64>:<ciphertextBase64>"
 * Legacy v1: "ENC:<ivBase64>:<ciphertextBase64>" (decrypt-only backward compatibility)
 */
object BackupEncryption {
    private const val PREFS_NAME = "reality_encryption_prefs"
    private const val KEY_PASSPHRASE = "backup_password"
    private const val TRANSFORMATION = "AES/GCM/NoPadding"
    private const val SALT_LENGTH = 16
    private const val IV_LENGTH = 12
    private const val TAG_LENGTH_BITS = 128
    private const val PBKDF2_ITERATIONS = 210_000

    fun hasPassphrase(context: Context): Boolean {
        val pass = getSavedPassphrase(context)
        return !pass.isNullOrBlank()
    }

    fun getSavedPassphrase(context: Context): String? {
        return SecurePreferences.get(context, PREFS_NAME).getString(KEY_PASSPHRASE, null)
    }

    fun savePassphrase(context: Context, passphrase: String) {
        require(passphrase.length >= 8) { "Backup passphrase must be at least 8 characters." }
        SecurePreferences.get(context, PREFS_NAME).edit()
            .putString(KEY_PASSPHRASE, passphrase)
            .apply()
    }

    fun clearPassphrase(context: Context) {
        SecurePreferences.get(context, PREFS_NAME).edit()
            .remove(KEY_PASSPHRASE)
            .apply()
    }

    private fun deriveKeyV2(passphrase: String, salt: ByteArray): SecretKey {
        val spec = PBEKeySpec(passphrase.toCharArray(), salt, PBKDF2_ITERATIONS, 256)
        val factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
        val keyBytes = factory.generateSecret(spec).encoded
        return SecretKeySpec(keyBytes, "AES")
    }

    private fun deriveLegacyKeyV1(passphrase: String): SecretKey {
        val md = MessageDigest.getInstance("SHA-256")
        val rawKey = md.digest(passphrase.toByteArray(Charsets.UTF_8))
        return SecretKeySpec(rawKey, "AES")
    }

    fun encrypt(context: Context, data: String, overridePassphrase: String? = null): String {
        val passphrase = overridePassphrase ?: getSavedPassphrase(context)
        require(!passphrase.isNullOrBlank()) {
            "Backup passphrase not set. Please set a Backup Passphrase in Settings before backing up."
        }

        val rng = SecureRandom()
        val salt = ByteArray(SALT_LENGTH).also { rng.nextBytes(it) }
        val iv = ByteArray(IV_LENGTH).also { rng.nextBytes(it) }
        val key = deriveKeyV2(passphrase, salt)

        val cipher = Cipher.getInstance(TRANSFORMATION)
        cipher.init(Cipher.ENCRYPT_MODE, key, GCMParameterSpec(TAG_LENGTH_BITS, iv))
        val encryptedData = cipher.doFinal(data.toByteArray(Charsets.UTF_8))

        val saltB64 = Base64.encodeToString(salt, Base64.NO_WRAP)
        val ivB64 = Base64.encodeToString(iv, Base64.NO_WRAP)
        val dataB64 = Base64.encodeToString(encryptedData, Base64.NO_WRAP)
        return "ENC2:$saltB64:$ivB64:$dataB64"
    }

    fun decrypt(context: Context, encryptedString: String, overridePassphrase: String? = null): String {
        val passphrase = overridePassphrase ?: getSavedPassphrase(context)
        require(!passphrase.isNullOrBlank()) {
            "Backup passphrase not set. Please enter your Backup Passphrase in Settings to restore."
        }

        return when {
            encryptedString.startsWith("ENC2:") -> {
                val parts = encryptedString.substring(5).split(":")
                require(parts.size == 3) { "Malformed ENC2 backup payload." }
                val salt = Base64.decode(parts[0], Base64.NO_WRAP)
                val iv = Base64.decode(parts[1], Base64.NO_WRAP)
                val ciphertext = Base64.decode(parts[2], Base64.NO_WRAP)

                val key = deriveKeyV2(passphrase, salt)
                val cipher = Cipher.getInstance(TRANSFORMATION)
                cipher.init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(TAG_LENGTH_BITS, iv))
                String(cipher.doFinal(ciphertext), Charsets.UTF_8)
            }
            encryptedString.startsWith("ENC:") -> {
                // Backward compatibility for legacy v1 backups
                val parts = encryptedString.substring(4).split(":")
                require(parts.size == 2) { "Malformed legacy ENC backup payload." }
                val iv = Base64.decode(parts[0], Base64.NO_WRAP)
                val ciphertext = Base64.decode(parts[1], Base64.NO_WRAP)

                val key = deriveLegacyKeyV1(passphrase)
                val cipher = Cipher.getInstance(TRANSFORMATION)
                cipher.init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(TAG_LENGTH_BITS, iv))
                String(cipher.doFinal(ciphertext), Charsets.UTF_8)
            }
            else -> throw IllegalArgumentException("Unencrypted or unrecognized backup format.")
        }
    }
}
