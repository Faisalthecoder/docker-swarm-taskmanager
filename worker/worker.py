import time
import redis

r = redis.Redis(host='redis', port=6379, db=0)

while True:
    task = r.lpop("task_queue")
    if task:
        print(f"Processing task: {task.decode()}")
    time.sleep(2)

