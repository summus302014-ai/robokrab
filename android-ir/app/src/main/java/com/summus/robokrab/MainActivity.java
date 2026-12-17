package com.summus.robokrab;

import android.app.Activity;
import android.content.Context;
import android.content.pm.PackageManager;
import android.hardware.ConsumerIrManager;
import android.os.Bundle;
import android.graphics.Typeface;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.Locale;

public class MainActivity extends Activity {
    private static final int TARGET_FREQUENCY_HZ = 39200;
    private ConsumerIrManager irManager;
    private TextView resultView;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        irManager = (ConsumerIrManager) getSystemService(Context.CONSUMER_IR_SERVICE);

        int pad = dp(22);
        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        content.setPadding(pad, dp(34), pad, pad);

        TextView title = new TextView(this);
        title.setText("RoboKrab IR Test");
        title.setTextSize(27);
        title.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        content.addView(title);

        TextView subtitle = new TextView(this);
        subtitle.setText("Этап 1 · проверка ИК-передатчика Xiaomi");
        subtitle.setTextSize(16);
        subtitle.setPadding(0, dp(8), 0, dp(24));
        content.addView(subtitle);

        resultView = new TextView(this);
        resultView.setTextSize(16);
        resultView.setLineSpacing(dp(5), 1f);
        resultView.setPadding(0, 0, 0, dp(24));
        content.addView(resultView);

        Button checkButton = new Button(this);
        checkButton.setText("Проверить ИК ещё раз");
        checkButton.setOnClickListener(v -> checkInfrared());
        content.addView(checkButton);

        TextView safety = new TextView(this);
        safety.setText("Пока приложение ничего не отправляет роботу. Оно только проверяет наличие ИК-передатчика и доступные частоты.");
        safety.setTextSize(13);
        safety.setPadding(0, dp(22), 0, 0);
        content.addView(safety);

        ScrollView scroll = new ScrollView(this);
        scroll.addView(content);
        setContentView(scroll);

        checkInfrared();
    }

    private void checkInfrared() {
        StringBuilder report = new StringBuilder();
        boolean feature = getPackageManager().hasSystemFeature(PackageManager.FEATURE_CONSUMER_IR);
        report.append("Системная функция Consumer IR: ")
                .append(feature ? "ЕСТЬ" : "НЕ ОБНАРУЖЕНА")
                .append("\n\n");

        if (irManager == null) {
            report.append("ConsumerIrManager недоступен.\n");
            report.append("Пока нельзя проверить ИК через стандартный Android API.");
            resultView.setText(report.toString());
            return;
        }

        boolean emitter = irManager.hasIrEmitter();
        report.append("ИК-передатчик: ")
                .append(emitter ? "ОБНАРУЖЕН" : "НЕ ОБНАРУЖЕН")
                .append("\n\n");

        if (!emitter) {
            report.append("Телефон или прошивка не предоставляют ИК-передатчик приложению.");
            resultView.setText(report.toString());
            return;
        }

        ConsumerIrManager.CarrierFrequencyRange[] ranges = irManager.getCarrierFrequencies();
        if (ranges == null || ranges.length == 0) {
            report.append("Телефон не сообщил диапазоны частот.\n");
            report.append("Это ещё не доказывает, что передатчик не работает.");
            resultView.setText(report.toString());
            return;
        }

        boolean targetSupported = false;
        report.append("Доступные диапазоны:\n");
        for (ConsumerIrManager.CarrierFrequencyRange range : ranges) {
            int min = range.getMinFrequency();
            int max = range.getMaxFrequency();
            report.append(String.format(Locale.US, "• %,d–%,d Hz\n", min, max));
            if (TARGET_FREQUENCY_HZ >= min && TARGET_FREQUENCY_HZ <= max) {
                targetSupported = true;
            }
        }

        report.append("\nНужная RoboQuad частота: 39 200 Hz\n");
        report.append(targetSupported
                ? "РЕЗУЛЬТАТ: частота попадает в поддерживаемый диапазон."
                : "РЕЗУЛЬТАТ: 39 200 Hz не указана в поддерживаемых диапазонах.");

        resultView.setText(report.toString());
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
