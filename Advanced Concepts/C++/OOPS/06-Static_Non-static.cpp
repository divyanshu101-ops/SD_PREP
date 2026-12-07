#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;                  // Non-static
    int rollNo;                   // Non-static

    static int totalStudents;     // Static

    Student(string n, int r) {
        name = n;
        rollNo = r;
        totalStudents++;
    }

    void display() {
        cout << name << " " << rollNo << endl;
    }

    static void showTotal() {
        cout << "Total Students: " << totalStudents << endl;
    }
};

// Definition of static data member
int Student::totalStudents = 0;

int main() {
    Student s1("Rahul", 101);
    Student s2("Amit", 102);
    Student s3("Raj", 103);

    s1.display();
    s2.display();
    s3.display();

    // We don't need to create an object to call a static member function.
    Student::showTotal();
}