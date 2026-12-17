plugins {
    id("com.android.application")
}

android {
    namespace = "com.summus.robokrab"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.summus.robokrab"
        minSdk = 23
        targetSdk = 28
        versionCode = 1
        versionName = "0.1-ir-check"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
