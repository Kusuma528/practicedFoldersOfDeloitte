import asyncio

async def task1():
    print("Task1 started")
    await asyncio.sleep(2)
    print("Task1 finished")

async def task2():
    print("Task2 started")
    await asyncio.sleep(1)
    print("Task2 finished")

async def main():
    await asyncio.gather(
        task1(),
        task2()
    )

asyncio.run(main())