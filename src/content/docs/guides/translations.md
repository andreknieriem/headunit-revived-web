---
title: Contributing Translations
description: Help us translate Open Headunit into your language.
---

Help us make Open Headunit accessible to everyone by contributing translations!

## Supported Languages (v3.5.0+)
Open Headunit currently includes translations for over 20 languages, with 5 newly added in **v3.5.0**:
- 🇨🇳 **Simplified Chinese** (`values-zh-rCN`) *(New in 3.5.0)*
- 🇮🇩 **Indonesian** (`values-in`) *(New in 3.5.0)*
- 🇮🇳 **Hindi** (`values-hi`) *(New in 3.5.0)*
- 🇹🇭 **Thai** (`values-th`) *(New in 3.5.0)*
- 🇵🇹 **European Portuguese** (`values-pt-rPT`) *(New in 3.5.0)*
- 🇧🇷 Brazilian Portuguese (`values-pt-rBR`)
- 🇩🇪 German (`values-de`), 🇫🇷 French (`values-fr`), 🇪🇸 Spanish (`values-es`), 🇮🇹 Italian (`values-it`)
- 🇳🇱 Dutch (`values-nl`), 🇵🇱 Polish (`values-pl`), 🇷🇺 Russian (`values-ru`), 🇺🇦 Ukrainian (`values-uk`)
- 🇯🇵 Japanese (`values-ja`), 🇰🇷 Korean (`values-ko`), 🇹🇼 Traditional Chinese (`values-zh-rTW`), 🇻🇳 Vietnamese (`values-vi`)
- 🇸🇦 Arabic (`values-ar`), 🇹🇷 Turkish (`values-tr`), 🇭🇺 Hungarian (`values-hu`), 🇨🇿 Czech (`values-cs`), 🇬🇪 Georgian (`values-ka`), 🇷🇴 Romanian (`values-ro`)

## How to Contribute

Translating the app is straightforward. You don't need to be a developer.

### 1. Locate the Base File
All application strings are stored in the English base file on GitHub:
[`app/src/main/res/values/strings.xml`](https://github.com/andreknieriem/headunit-revived/blob/main/app/src/main/res/values/strings.xml)

### 2. Create your Language Folder
If your language is not yet supported, create a new folder in `app/src/main/res/` named `values-<lang>`, where `<lang>` is the ISO 639-1 code (e.g., `values-fr` for French).

### 3. Translate the Strings
1.  Copy the content of `strings.xml`.
2.  Translate the text between the `<string>...</string>` tags.
3.  **Important:**
    *   Do **not** translate the `name="..."` attribute (e.g., keep `name="app_name"`).
    *   Keep placeholders like `%s`, `%d` or HTML tags exactly where they belong.

### 4. Submit your Translation
*   **Pull Request:** If you know how to use GitHub, fork the repo and submit a PR.
*   **Issue:** Alternatively, open an [Issue](https://github.com/andreknieriem/headunit-revived/issues) and attach your translated `strings.xml` file. We will integrate it for you!

Thank you for your help!
