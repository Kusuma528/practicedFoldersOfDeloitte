package main

import (
	"fmt"

	"github.com/google/uuid"
)

func main() {
	fmt.Println("go module")
	userid := uuid.New()
	fmt.Println("userid", userid)

}
