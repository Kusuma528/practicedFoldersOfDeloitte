package main

import (
	"log"
	"os"
)

func main() {

	// log.Println("this is logs 1")
	// log.Println("this is logs 2")
	// log.Println("this is logs 3")
	// log.Println("this is logs 4")
	logFile, err := os.OpenFile("applog.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0666)

	if err != nil {
		log.Println("something is wrong")
	} else {
		log.SetOutput(logFile)
	}
	defer logFile.Close()
	log.SetPrefix("my app")
	log.SetFlags(log.Ltime | log.Ldate | log.Lshortfile)
	normalErrorDemo()

	// log.Fatalln("this is logs 1")
	// log.Fatalln("this is logs 1")
	// log.Fatalln("this is logs 1")
	// log.Fatalln("this is logs 1")

}
func fetalErrorDemo() {
	log.Fatalln("this is logs 1")
	log.Fatalln("this is logs 1")
	log.Fatalln("this is logs 1")
	log.Fatalln("this is logs 1")
}
func normalErrorDemo() {
	log.Println("this is logs 1")
	log.Println("this is logs 2")
	log.Println("this is logs 3")
	log.Println("this is logs 4")

}
