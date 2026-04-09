sum=lambda x:x+x
print(sum(5))


def appl(fn,value):
    return 6+fn(value)

cube=lambda x:x*x*x
print(appl(cube,6))

print(appl(lambda x:x*x*x,6))

#mapping
my_list=[1,2,3,4,5]
result=list(map(lambda x: x*x,my_list))
print(result)

#sorting
my_list_tuple=[(1,3),(1,2),(1,1)]
my_list_tuple.sort(key=lambda x:x[1])
print(my_list_tuple)
