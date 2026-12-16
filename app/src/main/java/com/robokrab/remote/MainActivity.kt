package com.robokrab.remote

import android.app.Activity
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.ConsumerIrManager
import android.os.Bundle
import android.view.Gravity
import android.view.ViewGroup
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

class MainActivity : Activity() {
    private lateinit var statusText: TextView
    private lateinit var detailsText: TextView
    private var irManager: ConsumerIrManager? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        irManager = getSystemService(Context.CONSUMER_IR_SERVICE) as? ConsumerIrManager
        buildScreen()
        refreshIrStatus()
    }

    private fun buildScreen() {
        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(28, 36, 28, 28)
        }
        val title = TextView(this).apply {
            text = "RoboKrab Remote"
            textSize = 28f
            gravity = Gravity.CENTER
        }
        val subtitle = TextView(this).apply {
            text = "проверка ИК-передатчика"
            textSize = 16f
            gravity = Gravity.CENTER
            setPadding(0, 8, 0, 28)
        }
        statusText = TextView(this).apply {
            textSize = 19f
            gravity = Gravity.CENTER
            setPadding(0, 16, 0, 16)
        }
        detailsText = TextView(this).apply {
            textSize = 15f
            setPadding(0, 12, 0, 20)
        }
        val refreshButton = Button(this).apply {
            text = "Проверить ещё раз"
            setOnClickListener { refreshIrStatus() }
        }
        val note = TextView(this).apply {
            text = "Пока приложение только проверяет возможности телефона. Оно не отправляет случайные сигналы роботу: сначала нужно получить настоящие команды с оригинального пульта."
            textSize = 14f
            setPadding(0, 28, 0, 0)
        }

        listOf(title, subtitle, statusText, detailsText, refreshButton, note).forEach {
            content.addView(it, matchWidth())
        }
        setContentView(ScrollView(this).apply { addView(content) })
    }

    private fun refreshIrStatus() {
        val hasFeature = packageManager.hasSystemFeature(PackageManager.FEATURE_CONSUMER_IR)
        val manager = irManager

        if (!hasFeature || manager == null) {
            statusText.text = "ИК-передатчик не обнаружен"
            detailsText.text = "Android не сообщает приложению о доступном Consumer IR передатчике. Это ещё не доказывает, что в телефоне физически нет ИК-порта: производитель мог не открыть стандартный Android-интерфейс."
            return
        }
        if (!manager.hasIrEmitter()) {
            statusText.text = "ИК-передатчик недоступен"
            detailsText.text = "Системный ИК-сервис найден, но сообщает, что передатчик недоступен."
            return
        }

        statusText.text = "ИК-передатчик обнаружен"
        val ranges = manager.carrierFrequencies
        detailsText.text = if (ranges.isNullOrEmpty()) {
            "Телефон подтвердил наличие ИК-передатчика, но не сообщил поддерживаемые частоты."
        } else {
            buildString {
                append("Поддерживаемые диапазоны частот:\n")
                ranges.forEach { range ->
                    append("• ${range.minFrequency}–${range.maxFrequency} Гц\n")
                }
                append("\nСледующий шаг — выяснить протокол и команды Roboquad.")
            }
        }
    }

    private fun matchWidth() = LinearLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.WRAP_CONTENT
    )
}
