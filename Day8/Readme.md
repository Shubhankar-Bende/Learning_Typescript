
# ============== Topic 11: INHERITANCE AND ACCESS MODIFIERS ==============

## Key Learnings:

# Inheritance:
   - Inheritance in lets a child (derived) class reuse properties and methods from a parent (base) class using the 'extends' keyword. 
   - TypeScript supports single and multilevel class inheritance, while interfaces can extend multiple interfaces.

1. extends and super Keyword:
    - extends: Allows a child (subclass) to inherit properties and methods from a parent (base/superclass).
    - super: Inside a child's constructor(...), super(...) must be called before using this to initialize the parent class. We can also call parent methods via super.methodName().


2. Method Overriding:
    - When a child class defines a method with the same name as a method in its parent class to customize or extend behavior for that specific type.
    - We can call super.methodName() inside the overridden method if we want to reuse the parent logic and add extra behavior on top.


3. Access Modifiers (public, private, protected):
    - public (default): Accessible everywhere—inside the class, subclasses, and outside code/tests.
    - private: Accessible only inside the class where it is declared (not in subclasses and not outside).
    - protected: Accessible inside the declaring class and any subclass (extends), but not accessible from outside code/tests.