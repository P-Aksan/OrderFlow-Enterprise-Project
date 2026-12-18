"""Optional Apache Airflow example: daily OrderFlow order summary.

This DAG is a learning/demo artifact. It expects an Airflow connection named
ORDERFLOW_DB if you later connect it to a real SQL database. It is not needed
to run or host the GitHub Pages frontend.
"""
from datetime import datetime, timedelta
from airflow import DAG
from airflow.operators.python import PythonOperator

def build_daily_summary():
    # Replace this demonstration task with a SQL query against your hosted DB.
    print("OrderFlow daily summary task executed.")
    print("Suggested metrics: order_count, revenue, cancellation_rate, top_product.")

with DAG(
    dag_id="orderflow_daily_summary",
    description="Daily batch analytics example for OrderFlow Enterprise",
    start_date=datetime(2026, 1, 1),
    schedule="@daily",
    catchup=False,
    default_args={"owner": "orderflow", "retries": 1, "retry_delay": timedelta(minutes=5)},
    tags=["orderflow", "analytics", "demo"],
) as dag:
    daily_summary = PythonOperator(
        task_id="build_daily_order_summary",
        python_callable=build_daily_summary,
    )
