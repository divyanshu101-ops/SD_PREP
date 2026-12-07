#include <iostream>
using namespace std;

class Car {
public:
    string brand;
    int speed;

    void start() {
        cout << "Car started";
        cout << endl;
    }

    void accelerate() {
        speed += 10;
    }
};

int main() {
    Car c1;

    c1.brand = "BMW";
    c1.speed = 0;

    c1.start();
    c1.accelerate();

    cout << c1.speed << endl;
    cout << c1.brand << endl;
}