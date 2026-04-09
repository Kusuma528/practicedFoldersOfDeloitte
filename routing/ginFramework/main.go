package main

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {
	fmt.Println("gin basics")
	r := gin.Default()
	// r.GET("/",homeHandlerfunc)
	// r.GET("/user",GetHandler)

	r.GET("/home", func(c *gin.Context) {

		c.JSON(http.StatusOK, gin.H{
			"message": "home called",
		})
	})
	r.Run(":8080")
}
