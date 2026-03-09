import logging


def setup_logger():
    """Настройка логгера."""

    logging.basicConfig(
        level=logging.INFO,  # Или DEBUG, если нужен детализированный лог
        format="%(asctime)s  - %(name)s - %(levelname)s - %(message)s",
        handlers=[
            logging.FileHandler("app.log"),  # Логи пишутся в файл
            logging.StreamHandler()  # И выводятся в консоль
        ]
    )

    logging.info("Logger initialized")
