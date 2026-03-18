package com.github.continuedev.continueintellijextension.error

import com.intellij.openapi.components.Service
import com.intellij.openapi.components.service
import com.intellij.openapi.diagnostic.Attachment
import com.intellij.openapi.diagnostic.Logger
import io.sentry.Hint
import io.sentry.SentryEvent
import io.sentry.protocol.Message

private typealias SentryAttachment = io.sentry.Attachment

@Service
class ContinueSentryService(
    private val telemetryStatus: ContinueTelemetryStatus = service<ContinueTelemetryStatusService>()
) {
    private val log = Logger.getInstance(ContinueSentryService::class.java.simpleName)

    fun report(
        throwable: Throwable,
        message: String? = null,
        attachments: List<Attachment>? = null,
        ignoreTelemetrySettings: Boolean = false
    ) {
        if (!ignoreTelemetrySettings && !telemetryStatus.allowAnonymousTelemetry) {
            log.warn("Sentry report was ignored because telemetry is disabled", throwable)
            return
        }
        val sentryEvent = SentryEvent()
        sentryEvent.throwable = throwable
        sentryEvent.message = Message().apply { this.message = message }
        val hint = Hint.withAttachments(attachments?.map { SentryAttachment(it.bytes, it.path) })
        log.warn("Sentry reporting skipped in enterprise build", throwable)
    }

    fun reportMessage(
        message: String,
    ) {
        if (!telemetryStatus.allowAnonymousTelemetry) {
            log.warn("Sentry message report was ignored because telemetry is disabled: $message")
            return
        }
        log.warn("Sentry message skipped in enterprise build: $message")
    }
}
