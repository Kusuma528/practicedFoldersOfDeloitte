package main

import (
	"encoding/json"
	"fmt"
)

type Product struct {
	Name string `json:"id:int"`
}

func main() {
	fmt.Println("json data handling")
	p1 := Product{Name: "P1"}
	jsonData, err := json.Marshal(p1)

	if err != nil {
		fmt.Println("Something when wrong while conversion")

	} else {
		fmt.Println("json data after conversion", string(jsonData))
	}
}
