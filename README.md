# فرم پرسشنامه برند

صفحه فرم: https://aliive.github.io/NKHdocu/

## راه‌اندازی ذخیره پاسخ‌ها در Google Sheets (یک‌بار، دستی)

1. در Google Drive یک Google Sheet خالی بسازید.
2. از منوی **Extensions → Apps Script** را باز کنید.
3. محتوای فایل `Code.gs` همین ریپو را جای کد پیش‌فرض بگذارید و ذخیره کنید.
4. **Deploy → New deployment** → نوع **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. دسترسی‌ها را تأیید کنید (اگر هشدار «unverified» آمد: Advanced → Go to ...).
6. آدرسی که با `https://script.google.com/macros/s/.../exec` شروع می‌شود را کپی کنید.
7. در `index.html` مقدار `SCRIPT_URL` را با این آدرس جایگزین کنید.

هر ارسال فرم یک ردیف به شیت اضافه می‌کند؛ ردیف اول عنوان سؤال‌هاست.
