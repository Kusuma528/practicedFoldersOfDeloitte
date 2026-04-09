def greet(fn):
    def func():
        print("good morning")
        fn()
        print("thank you")
    return func
@greet
def world():
    print("hello")

world()