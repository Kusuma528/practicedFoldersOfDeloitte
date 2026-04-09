package main

import (
	"fmt"
	"net/http"
	_ "net/http/pprof"
	"time"
)

func main() {
	fmt.Println("http profiling")
	go func() {
		fmt.Println(http.ListenAndServe("localhost:8080", nil))
	}()
	time.Sleep(3 * time.Second)
	select {}

}
