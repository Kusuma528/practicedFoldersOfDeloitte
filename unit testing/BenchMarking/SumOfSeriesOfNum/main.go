package main

import "fmt"

func SumWithLoop(n int) int {
	sum := 0
	for i := 1; i <= n; i++ {
		sum += i
	}
	return sum
}
func SumWithFormula(n int) int {
	sum := n * (n + 1) / 2
	return sum
}
func main() {
	sumTest := SumWithFormula(10)
	fmt.Println(sumTest)
	sumTest = SumWithLoop(10)
	fmt.Println(sumTest)

}
