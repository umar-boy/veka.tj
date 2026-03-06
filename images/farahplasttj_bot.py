import pandas as pd
from telegram import Update, ReplyKeyboardMarkup, KeyboardButton
from telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes
from datetime import datetime
import os
import pytz

TOKEN = "7114332273:AAH-kHW_lSN5u5ha0_C0joYFWe34829Td_0"

ADMIN_PHONE = "+992002997099"  
ALLOWED_PHONES = [
    "+992114422006",
    "+992990000050"
]

FILE = "construction.xlsx"
TZ = pytz.timezone("Asia/Dushanbe")

AUTHORIZED_USERS = {}

def create_excel():
    if not os.path.exists(FILE):
        df = pd.DataFrame(columns=[
            "Дата","Менеджер","Телефон менеджера",
            "Этаж","Комнат","Подъезд",
            "м2","Цена за м2","Цена",
            "Оплачено","Остаток",
            "Клиент","Телефон",
            "Тип расхода","Сумма расхода","Комментарий",
            "Статус квартиры","Итог",
            "Город","мкр","Улица",
            "Курс доллара","Материал","Приход"
        ])
        df.to_excel(FILE, index=False)

create_excel()

def phone_button():
    return ReplyKeyboardMarkup(
        [[KeyboardButton("📱 Отправить номер", request_contact=True)]],
        resize_keyboard=True
    )

def get_menu(role):
    buttons = [["➕ Добавить запись", "🏠 Статус квартир"]]
    if role == "admin":
        buttons.append(["📥 Скачать Excel", "📊 Итог финансов"])
    return ReplyKeyboardMarkup(buttons, resize_keyboard=True)

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "📱 Для входа отправьте номер телефона:",
        reply_markup=phone_button()
    )

async def contact_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    contact = update.message.contact
    user_id = update.effective_user.id
    phone = contact.phone_number

    if not phone.startswith("+"):
        phone = "+" + phone

    if phone == ADMIN_PHONE:
        AUTHORIZED_USERS[user_id] = "admin"
        await update.message.reply_text(
            "✅ Вы вошли как АДМИН",
            reply_markup=get_menu("admin")
        )
        return

    if phone in ALLOWED_PHONES:
        AUTHORIZED_USERS[user_id] = "employee"
        await update.message.reply_text(
            "✅ Доступ разрешён",
            reply_markup=get_menu("employee")
        )
        return

    await update.message.reply_text("❌ Номер не зарегистрирован.")

def check_access(user_id):
    return user_id in AUTHORIZED_USERS

async def handle(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id

    if not check_access(user_id):
        await update.message.reply_text("Сначала отправьте номер.", reply_markup=phone_button())
        return

    role = AUTHORIZED_USERS[user_id]
    name = update.effective_user.first_name
    text = update.message.text

    if text == "➕ Добавить запись":
        context.user_data["step"] = 0
        context.user_data["data"] = {}
        await update.message.reply_text("Введите этаж:")
        return

    fields = [
        "Этаж","Комнат","Подъезд",
        "м2","Цена за м2",
        "Оплачено",
        "Клиент","Телефон",
        "Тип расхода","Сумма расхода","Комментарий",
        "Город","мкр","Улица",
        "Курс доллара","Материал","Приход"
    ]

    if "step" in context.user_data:
        step = context.user_data["step"]
        context.user_data["data"][fields[step]] = text

        if step + 1 < len(fields):
            context.user_data["step"] += 1
            await update.message.reply_text(f"Введите {fields[step+1]}:")
            return

        data = context.user_data["data"]

        try:
            m2 = float(data["м2"])
            price_per_m2 = float(data["Цена за м2"])
            paid = float(data["Оплачено"])
            expense = float(data["Сумма расхода"])
            income = float(data["Приход"])
        except:
            await update.message.reply_text("❌ Ошибка чисел.")
            context.user_data.clear()
            return

        price = m2 * price_per_m2
        remainder = price - paid
        total_profit = paid + income - expense

        df = pd.read_excel(FILE)

        new_row = {
            "Дата": datetime.now(TZ).strftime("%d.%m.%Y %H:%M:%S"),
            "Менеджер": name,
            "Телефон менеджера": "",
            "Этаж": data["Этаж"],
            "Комнат": data["Комнат"],
            "Подъезд": data["Подъезд"],
            "м2": m2,
            "Цена за м2": price_per_m2,
            "Цена": price,
            "Оплачено": paid,
            "Остаток": remainder,
            "Клиент": data["Клиент"],
            "Телефон": data["Телефон"],
            "Тип расхода": data["Тип расхода"],
            "Сумма расхода": expense,
            "Комментарий": data["Комментарий"],
            "Статус квартиры": "Продано",
            "Итог": total_profit,
            "Город": data["Город"],
            "мкр": data["мкр"],
            "Улица": data["Улица"],
            "Курс доллара": data["Курс доллара"],
            "Материал": data["Материал"],
            "Приход": income
        }

        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
        df.to_excel(FILE, index=False)

        context.user_data.clear()

        for uid, r in AUTHORIZED_USERS.items():
            if r == "admin":
                await context.bot.send_message(
                    chat_id=uid,
                    text=f"🆕 Новая продажа\n👤 {name}\n💰 {price}"
                )

        await update.message.reply_text(
            "✅ Запись сохранена!",
            reply_markup=get_menu(role)
        )
        return

    if text == "🏠 Статус квартир":
        df = pd.read_excel(FILE)
        if df.empty:
            await update.message.reply_text("Нет данных о квартирах.")
            return

        message = "📋 Статус квартир:\n\n"
        for i, row in df.iterrows():
            status = row.get("Статус квартиры", "Свободно")
            city = row.get("Город", "–")
            district = row.get("мкр", "–")
            street = row.get("Улица", "–")
            apartment = f"{row.get('Этаж','?')} этаж, {row.get('Комнат','?')} ком."
            message += f"{status} | {city}, {district}, {street} | {apartment}\n"

        await update.message.reply_text(message)
        return

    if text == "Свободные квартиры":
        df = pd.read_excel(FILE)
        free = df[df["Статус квартиры"] != "Продано"]
        if free.empty:
            await update.message.reply_text("Свободных квартир нет.")
            return

        message = "🏠 Свободные квартиры:\n"
        for i, row in free.iterrows():
            city = row.get("Город", "–")
            district = row.get("мкр", "–")
            street = row.get("Улица", "–")
            apartment = f"{row.get('Этаж','?')} этаж, {row.get('Комнат','?')} ком."
            message += f"{city}, {district}, {street} | {apartment}\n"

        await update.message.reply_text(message)
        return

    if text == "📥 Скачать Excel" and role == "admin":
        with open(FILE, "rb") as f:
            await update.message.reply_document(f)
        return

    if text == "📊 Итог финансов" and role == "admin":
        df = pd.read_excel(FILE)
        if df.empty:
            await update.message.reply_text("Нет данных для расчёта итога.")
            return

        total_paid = df["Оплачено"].sum()
        total_income = df["Приход"].sum()
        total_expense = df["Сумма расхода"].sum()
        total_profit = df["Итог"].sum()

        await update.message.reply_text(
            f"📊 Итог финансов:\n\n"
            f"💰 Оплачено: {total_paid}\n"
            f"💵 Приход: {total_income}\n"
            f"💸 Расходы: {total_expense}\n"
            f"🤑 Общий итог (прибыль): {total_profit}"
        )
        return

    await update.message.reply_text("Выберите действие.")

app = ApplicationBuilder().token(TOKEN).build()

app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.CONTACT, contact_handler))
app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle))

print("Бот запущен...")
app.run_polling()
