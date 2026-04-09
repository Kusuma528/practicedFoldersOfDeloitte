package main

import "testing"

func TestAdd(t *testing.T) {
	got := Add(10, 20)
	expected := 30
	if got != expected {
		t.Errorf("Add(10,20)=%d and Expected=%d", got, expected)
	}
}

func TestMulti(t *testing.T) {
	got := multi(10, 20)
	expected := 200
	if got != expected {
		t.Errorf("multi(10,20)=%d and Expected=%d", got, expected)
	}
}
func TestSubtract(t *testing.T) {
	got := subtract(20, 20)
	expected := 0
	if got != expected {
		t.Errorf("subtract(20,20)=%d and Expected=%d", got, expected)
	}
}
func TestDivide(t *testing.T) {
	got := Divide(20, 20)
	expected := 1
	if got != expected {
		t.Errorf("Divide(20,20)=%d and Expected=%d", got, expected)
	}
}

func TestMod(t *testing.T) {
	got := mod(63, 60)
	expected := 3
	if got != expected {
		t.Errorf("mod(10,20)=%d and Expected=%d", got, expected)

	}
}
