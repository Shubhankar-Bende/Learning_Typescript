# ============== Topic 10: CLASSES ==============

## Key Learnings:

# Classes:
  - Class is a blueprint for creating objects that bundle properties (data) and methods (functions) together. 
  - Classes are used to build Page Object Models (POMs), reusable test helpers, API clients, and domain models.


1. Creating Classes
  - A class must be with the `class` keyword, initialize its properties inside `constructor(...)` and create real instances using the `new` keyword.
  - Syntax
    ```typescript
    class ClassName {
      propertyName: string;
      constructor(propertyName: string) {
      this.propertyName = propertyName;
    }
    methodName(): string {
    return this.propertyName;
    }
    }
    const instance = new ClassName("value");
    ```

2. readonly Properties
  - A readonly property can only be assigned a value when declared or inside the constructor. Once initialized, we cannot overwriting it anywhere else in our code.
  - It protects constant test identifiers from accidental mutation during a test run.
  - Syntax
    ```typescript
      class ClassName {
      readonly propertyName: PropertyType;
      mutableProperty: PropertyType;

      constructor(propertyName: PropertyType, mutableProperty: PropertyType) {
        this.propertyName = propertyName;
        this.mutableProperty = mutableProperty;
      }
    }
    ```

3. Static Variables & Static Methods
  - Members marked with static belong to the class itself, not to individual object instances created with new. We access them directly using `ClassName.memberName`
  - Syntax
    ```typescript
      class ClassName {
        static staticVariable: VariableType = value;
        static readonly staticConstant: ConstantType = value;

        static staticMethod(param: ParamType): ReturnType {
        return result;
        }
    }
    ClassName.staticVariable;
    ClassName.staticConstant;
    ClassName.staticMethod(arg);
    ```

4. Method Overloading
  - Method overloading lets us define multiple call signatures (different parameter combinations/return types) for a single method name, followed by one implementation signature that handles all cases.
  - Overload signatures exist at compile time for type checking the single implementation signature must make optional/union parameters compatible with all overloads.
  - Syntax
    ```typescript
    class ClassName {
      methodName(param1: TypeA): ReturnTypeA;
      methodName(param1: TypeA, param2: TypeB): ReturnTypeB;
      methodName(param1: TypeA, param2?: TypeB): ReturnTypeA | ReturnTypeB {
      return result;
      }
    }
    ```