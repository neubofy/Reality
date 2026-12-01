package com.neubofy.reality.utils

import java.security.MessageDigest
import java.security.SecureRandom
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.PBEKeySpec
import android.util.Base64

/**
 * Security utilities for password hashing and validation.
 */
object SecurityUtils {

    private const val PBKDF2_ITERATIONS = 210_000

    private fun hashPasswordOldBytes(password: String): ByteArray {
        return MessageDigest.getInstance("SHA-256").digest(password.toByteArray(Charsets.UTF_8))
    }

    /**
     * Hashes a password using PBKDF2WithHmacSHA256 (210,000 iterations).
     */
    fun hashPassword(password: String): String {
        val salt = ByteArray(16)
        SecureRandom().nextBytes(salt)

        val spec = PBEKeySpec(password.toCharArray(), salt, PBKDF2_ITERATIONS, 256)
        val factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
        val hash = factory.generateSecret(spec).encoded

        val saltBase64 = Base64.encodeToString(salt, Base64.NO_WRAP)
        val hashBase64 = Base64.encodeToString(hash, Base64.NO_WRAP)

        return "pbkdf2_sha256\$$PBKDF2_ITERATIONS\$$saltBase64\$$hashBase64"
    }

    /**
     * Verifies a password against a stored hash (supports PBKDF2 and constant-time legacy SHA-256).
     */
    fun verifyPassword(password: String, storedHash: String): Boolean {
        if (!storedHash.startsWith("pbkdf2_sha256$")) {
            val computedHex = hashPasswordOldBytes(password).joinToString("") { "%02x".format(it) }
            return MessageDigest.isEqual(
                computedHex.toByteArray(Charsets.UTF_8),
                storedHash.toByteArray(Charsets.UTF_8)
            )
        }

        return try {
            val parts = storedHash.split("$")
            if (parts.size != 4) return false

            val iterations = parts[1].toInt()
            val salt = Base64.decode(parts[2], Base64.NO_WRAP)
            val storedHashBytes = Base64.decode(parts[3], Base64.NO_WRAP)

            val spec = PBEKeySpec(password.toCharArray(), salt, iterations, 256)
            val factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
            val computedHash = factory.generateSecret(spec).encoded

            MessageDigest.isEqual(storedHashBytes, computedHash)
        } catch (e: Exception) {
            TerminalLogger.log("ERROR: ${e.message}")
            false
        }
    }

    fun validatePassword(password: String): Pair<Boolean, String> {
        return when {
            password.length < 6 -> Pair(false, "Password must be at least 6 characters")
            password.length > 50 -> Pair(false, "Password too long")
            else -> Pair(true, "")
        }
    }

    fun validateKeywords(
        input: String,
        maxKeywords: Int = 10,
        maxLength: Int = 50
    ): List<String> {
        return input
            .split(",")
            .map { it.trim().lowercase() }
            .filter { it.isNotEmpty() && it.length <= maxLength }
            .distinct()
            .take(maxKeywords)
    }
}
