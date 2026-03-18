package com.github.continuedev.continueintellijextension.error

import com.intellij.openapi.components.Service
import com.intellij.openapi.diagnostic.Logger

@Service
class ContinuePostHogService {
    private val log = Logger.getInstance(ContinuePostHogService::class.java)

    fun capture(eventName: String, properties: Map<String, *>) {
        log.warn("PostHog capture skipped in enterprise build: $eventName")
    }
}
