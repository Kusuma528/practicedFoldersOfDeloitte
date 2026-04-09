package main

import (
	"fmt"
	"os"
	"runtime/pprof"
)

func SlowFunction(n int) int {
	sum := 0
	for i := 0; i < n; i++ {
		sum += i
	}
	return sum
}
func main() {
	f1, err := os.Create("prof.prof")
	if err != nil {
		fmt.Println("unable to Open File", f1)
	}
	defer f1.Close()
	pprof.StartCPUProfile(f1)
	defer pprof.StopCPUProfile()
	sum := SlowFunction(10_000_000)
	fmt.Println("SUM", sum)
}
