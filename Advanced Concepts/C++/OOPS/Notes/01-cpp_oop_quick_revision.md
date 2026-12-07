# Object-Oriented Programming (OOP) in C++ --- Quick Revision Notes

## 1. What is OOP?

-   OOP is a programming paradigm that organizes software around
    **objects**.
-   An object combines:
    -   **State:** data / attributes.
    -   **Behaviour:** functions / methods.
-   C++ is a **multi-paradigm** language: it supports procedural,
    object-oriented, generic and other styles.

### Benefits of OOP

-   **Modularity:** organize code into classes.
-   **Reusability:** reuse behaviour through composition and
    inheritance.
-   **Encapsulation:** control access to data.
-   **Abstraction:** expose essential operations and hide implementation
    details.
-   **Maintainability:** organize complex software more clearly.

## 2. Procedural Programming vs OOP

  -----------------------------------------------------------------------
  Procedural Programming              Object-Oriented Programming
  ----------------------------------- -----------------------------------
  Organized mainly around functions   Organized around objects

  Data and functions are generally    Groups data and related behaviour
  separate                            

  Reuse often through functions       Reuse through composition,
                                      inheritance, etc.

  Data protection depends on program  Classes provide access control
  design                              
  -----------------------------------------------------------------------

## 3. Four Pillars of OOP

1.  **Encapsulation:** bundling data and related functions; controlling
    access.
2.  **Abstraction:** exposing essential operations while hiding
    implementation details.
3.  **Inheritance:** deriving a new class from an existing class.
4.  **Polymorphism:** one interface can represent different behaviours.

## 4. Classes and Objects

### Class

-   A user-defined type / blueprint for creating objects.
-   Contains data members and member functions.

### Object

-   An instance of a class.
-   Has identity, state and behaviour.
-   Each object has its own non-static data members.

``` cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;          // Data member
    int age;               // Data member

    void introduce() {     // Member function
        cout << name << ", " << age << '\n';
    }
};

int main() {
    Student s1;
    s1.name = "Rahul";
    s1.age = 21;
    s1.introduce();
}
```

### Key terminology

-   `Student` → class.
-   `s1` → object.
-   `name`, `age` → data members.
-   `introduce()` → member function.
-   `.` → member access operator.

### Class vs Object

  Class                          Object
  ------------------------------ -------------------------
  Defines a user-defined type    Instance of a class
  Describes data and behaviour   Holds an object's state
  Blueprint/type                 Actual instance

## 5. Memory and Objects

-   Each object contains its own **non-static data members**.
-   Member-function code is generally shared; it is not copied into
    every object.
-   Static data members are shared and are not part of each object's
    individual representation.
-   Padding may be added for alignment, so object size is not always
    just the sum of member sizes.
-   `sizeof(object)` gives the object's size in bytes, including
    applicable padding.

### Automatic and Dynamic Objects

``` cpp
Student s1;                  // Automatic storage duration in this block

Student* s2 = new Student;   // Dynamically allocated object
delete s2;                   // Destroys object and releases storage
```

-   Prefer RAII and smart pointers for managing dynamic ownership in
    modern C++.

``` cpp
#include <memory>
auto s = std::make_unique<Student>();
```

## 6. Access Specifiers

  -----------------------------------------------------------------------
  Specifier                           Access
  ----------------------------------- -----------------------------------
  `public`                            Accessible wherever the
                                      class/object is accessible

  `private`                           Accessible within the class and its
                                      friends

  `protected`                         Accessible within the class, its
                                      friends and derived classes
  -----------------------------------------------------------------------

-   Default access in a `class` is **private**.
-   Default access in a `struct` is **public**.

``` cpp
class BankAccount {
private:
    double balance = 1000;

public:
    void showBalance() {
        std::cout << balance;
    }
};
```

-   `account.showBalance()` is valid.
-   Direct access to `account.balance` is not allowed from outside the
    class.

## 7. The `this` Pointer

-   `this` is available inside non-static member functions.
-   It points to the current object.
-   Commonly used to distinguish a data member from a parameter with the
    same name.
-   Static member functions do not have a `this` pointer.

``` cpp
class Student {
public:
    int age;

    void setAge(int age) {
        this->age = age; // Member = parameter
    }
};
```

## 8. Static and Non-Static Members

### Non-static data members

-   Declared without `static`.
-   Each object has its own separate copy.
-   Accessed through an object, e.g. `s1.age`.

### Static data members

-   Declared using `static`.
-   One shared member belongs to the class, not a separate copy per
    object.
-   Can be accessed using `ClassName::member`.
-   Do not contribute to the size of each object.
-   A non-inline static data member generally needs one out-of-class
    definition.

``` cpp
class Student {
public:
    int age;                    // Non-static
    static int totalStudents;   // Static
};

int Student::totalStudents = 0;

int main() {
    Student s1, s2;
    s1.age = 20;
    s2.age = 22;

    Student::totalStudents = 2;
}
```

### C++17 `inline static`

-   `inline static` allows the static data member to be defined inside
    the class.

``` cpp
class Student {
public:
    inline static int count = 0;
};
```

### Static constants

``` cpp
class Mathematics {
public:
    static const int MAX = 100;
    static constexpr double PI = 3.14159;
};
```

### Non-static member functions

-   Called on an object.
-   Have access to the current object through `this`.
-   Can directly access both static and non-static members.

### Static member functions

-   Belong to the class, not a particular object.
-   Can be called using `ClassName::function()`.
-   Can directly access static members.
-   Cannot directly access non-static members; an object must be
    supplied.
-   Have no `this` pointer.
-   Cannot be `const` or `virtual`.

``` cpp
class Student {
public:
    int age = 20;
    static int count;

    void display() {                 // Non-static
        std::cout << age << count;
    }

    static void showCount() {        // Static
        std::cout << count;
    }

    static void showAge(Student& s) {
        std::cout << s.age;          // Through an explicit object
    }
};

int Student::count = 0;
```

### Static local variable vs static class member

-   **Static local variable:** retains its value between function calls;
    scope remains local to the block.
-   **Static class member:** shared by all objects of the class.

``` cpp
void counter() {
    static int x = 0;
    ++x;
    std::cout << x << '\n';
}
```

## 9. Static vs Non-Static --- Comparison

  -----------------------------------------------------------------------
  Feature                 Non-static              Static
  ----------------------- ----------------------- -----------------------
  Belongs to              Individual object       Class
                          (data) / object call    
                          (function)              

  Data copies             One per object          One shared member

  Access                  Usually through object  Through class or object

  `this`                  Available in non-static Not available
                          functions               

  Direct access to        Yes                     No
  non-static data                                 

  Direct access to static Yes                     Yes
  data                                            

  `const` member function Possible                Not applicable

  Virtual member function Possible                Not allowed

  Included in each        Non-static data: yes    No
  object's size                                   
  -----------------------------------------------------------------------

## 10. Important Output Questions

### Example 1 --- Separate non-static data per object

``` cpp
class Test {
public:
    int x = 10;
};

int main() {
    Test a, b;
    a.x = 20;
    std::cout << a.x << " " << b.x;
}
```

**Output:** `20 10`

Reason: `a.x` and `b.x` are separate object members.

### Example 2 --- Shared static data

``` cpp
class Test {
public:
    static int count;
};
int Test::count = 0;

int main() {
    Test a, b;
    a.count = 10;
    std::cout << b.count << " " << Test::count;
}
```

**Output:** `10 10`

Reason: both accesses refer to the same static member.

### Example 3 --- Static local variable

``` cpp
void counter() {
    static int x = 0;
    ++x;
    std::cout << x << " ";
}

int main() {
    counter();
    counter();
    counter();
}
```

**Output:** `1 2 3`

Reason: the local static variable retains its value between calls.

## 11. Common Interview Questions

1.  **What is OOP?**\
    A programming paradigm that organizes software around objects
    containing state and behaviour.

2.  **What is a class?**\
    A user-defined type that defines the data and functions of its
    objects.

3.  **What is an object?**\
    An instance of a class with identity, state and behaviour.

4.  **Is C++ purely object-oriented?**\
    No. C++ is multi-paradigm.

5.  **What are the four pillars of OOP?**\
    Encapsulation, abstraction, inheritance and polymorphism.

6.  **What is the default access specifier in a class and a struct?**\
    `private` in a class; `public` in a struct.

7.  **Does every object get a separate copy of member functions?**\
    Generally, no. Member-function code is shared; non-static data
    members belong to each object.

8.  **What is `this`?**\
    A pointer available in non-static member functions that refers to
    the current object.

9.  **Can a static function access a non-static member directly?**\
    No. It needs an object to access that member.

10. **Can a non-static function access a static member?**\
    Yes.

11. **Can a static member function use `this`?**\
    No.

12. **Can a static member function be virtual or const?**\
    No.

13. **Does a static data member affect `sizeof(object)`?**\
    No. It is not part of each object's representation.

14. **How can a static data member be defined?**\
    Traditionally outside the class using
    `int ClassName::member = value;`, or inside the class as
    `inline static` from C++17.

15. **What is the difference between a static local variable and a
    static class member?**\
    A static local retains its value across function calls; a static
    class member is shared across objects.

## 12. Quick Revision --- Must Remember

-   OOP organizes programs around objects.
-   A class is a user-defined type; an object is its instance.
-   Objects have their own non-static data members.
-   Member-function code is generally shared.
-   `private` is the default access in a class; `public` is the default
    in a struct.
-   `this` refers to the current object in a non-static member function.
-   Static data members are shared by all objects.
-   Static functions have no `this` pointer.
-   Static functions can directly access static members, not non-static
    members.
-   Static members do not contribute to each object's size.
-   Prefer `ClassName::staticMember` for clear static-member access.
-   Use smart pointers / RAII rather than unmanaged `new` and `delete`
    in normal modern C++ code.

------------------------------------------------------------------------

**Coverage in these notes:** OOP introduction, benefits, procedural vs
OOP, four pillars overview, classes, objects, memory basics, access
specifiers, `this`, static and non-static data members and functions,
and related interview questions.
