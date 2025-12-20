## Type Systems

A type system is a fundamental feature of a programming language that serves to classify and manage all data and operations within a program. By assigning a "type"—such as integer, string, boolean, or user-defined types—to every value, variable, and function, the type system helps both humans and computers understand what kinds of data can be stored and how they can be manipulated. This categorization is critical for catching bugs early (such as trying to add a number to a string), enforcing correct program behavior, and improving performance through optimizations. In essence, the type system acts as a set of rules that govern how data can be used, helping to prevent errors and create more robust, reliable code.

**Type inference** is a feature in many modern programming languages that lets the compiler or interpreter figure out the type of a variable based solely on the value you assign to it. For example, writing `var name = "Alice"` tells the compiler that `name` should be treated as a String, even though you didn’t explicitly state its type. This makes code shorter and easier to read, while still maintaining type safety.

The diagram below explains how type inference works and when you might need to declare a type explicitly:

```mermaid
graph TD
    A[Variable Declaration] --> B{Type Inference}
    B --> C["Compiler/Interpreter Analyzes Value"]
    C --> D[Determines Appropriate Type]
    D --> E[Assigns Type Automatically]

    F[Ambiguous Cases] --> G[Explicit Type Declaration Required]
    G --> H[Developer Provides Clarity]

    style B fill:#e3f2fd
    style E fill:#c8e6c9
    style G fill:#fff3e0
```

When you declare a variable, the type system determines how (or if) it can deduce that variable’s type.

**Type Inference (Automatic):**

   - You start by declaring a variable—let’s say, `var age = 30;`.
   - If you do *not* state the type explicitly (using syntax like `var` or `let` without a type), the compiler or interpreter looks at the value you assigned.
   - By analyzing this value (for example, the number `30`), the system figures out the most appropriate type (like `int` for whole numbers or `String` for text).
   - This type is then assigned to the variable behind the scenes, so your code remains concise, and you don’t have to repeat information the compiler can already see.

**Explicit Declaration (When Required):**

   - Sometimes, however, the value you assign doesn’t provide enough information for the system to be certain about the type. For example, if you write `var z = null;` or use a complex expression, it can’t safely guess.
   - In these ambiguous cases, the type system *requires* you to specify the type explicitly—such as `String? z = null;` to avoid confusion or subtle bugs.
   - Declaring the type explicitly is also helpful for code readability: it tells other programmers (and your future self) exactly what you intend that variable to be.

**In summary:**

Type inference saves you from writing repetitive type annotations when the type is obvious, making code shorter and cleaner. But, whenever the computer can't be sure about the type, you must explicitly specify it. This balance combines the benefits of convenience and safety, leading to both concise and reliable code.

### Primitive Data Types

A *primitive data type* is a basic type built into a programming language. These types represent the simplest forms of data and act as the building blocks for handling and manipulating information in a program. Common primitive types let you store things like text, numbers, and logic values.

Here are the most common primitive data types, with a simple explanation and code examples in several popular languages:

- **`String`**: Used for text, like words or sentences.

=== "Java"

    ```java
    final var phrase = "I'm a phrase";
    ```

=== "Kotlin"

    ```kotlin
    val phrase = "I'm a phrase"
    ```

=== "TypeScript"

    ```typescript
    const phrase = "I'm a phrase";
    ```

=== "Dart"

    ```dart
    const phrase = "I'm a phrase";
    ```

=== "Swift"

    ```swift
    let phrase = "I'm a phrase"
    ```

=== "Python"

    ```python
    phrase = "I'm a phrase"
    ```

- **`Float`**: A decimal number with limited precision (32 bits). Useful for storing numbers with a fractional part (e.g., 3.14).

=== "Java"

    ```java
    final var fl = 3.14F;
    ```

=== "Kotlin"

    ```kotlin
    val fl = 3.14F
    ```

=== "TypeScript"

    There's no separate float type in TypeScript. All decimals use the general `number` type.

=== "Dart"

    There's no float type in Dart. Use `double` for decimal numbers.

=== "Swift"

    ```swift
    let fl: Float = 3.14
    ```

=== "Python"

    ```python
    fl = 3.14
    ```

- **`Double`**: A decimal number with more precision (64 bits). Used when you need to store larger decimal numbers accurately.

=== "Java"

    ```java
    final var double = 1.79769313486231570e+308;
    ```

=== "Kotlin"

    ```kotlin
    val double = 1.79769313486231570e+308
    // Underscores may be used for readability.
    // val myReadableDouble = 1.797_693_134_862_315_70e+308
    ```

=== "TypeScript"

    There's no separate double type in TypeScript. The general `number` type is used.

=== "Dart"

    ```dart
    const double = 1.79769313486231570e+308;
    ```

=== "Swift"

    ```swift
    let double = 1.79769313486231570e+308
    ```

=== "Python"

    Python doesn't have a `double` type; use `float` for decimal numbers of any size.

- **`Short`**: A small, whole number without decimals (16 bits). Not available in every language.

=== "Java"

    ```java
    // Using Short to store a small integer.
    final Short ten = 10;
    ```

=== "Kotlin"

    ```kotlin
    val ten: Short = 10
    ```

=== "TypeScript"

    There's no short type in TypeScript (`number` covers all cases).

=== "Dart"

    No short type in Dart; use `int` for integer numbers.

=== "Swift"

    ```swift
    let ten: CShort = 10
    ```

=== "Python"

    Python does not have a special short type; use `int`.

- **`Integer`**: A regular whole number without decimal points (32 bits).

=== "Java"

    ```java
    final var myInt = 64000;
    ```

=== "Kotlin"

    ```kotlin
    val myInt = 64000
    ```

=== "TypeScript"

    There's no specific integer type in TypeScript; use `number`.

=== "Dart"

    ```dart
    const myInt = 64000;
    ```

=== "Swift"

    ```swift
    let myInt = 64000
    ```

=== "Python"

    ```python
    myInt = 64000
    ```

- **`Long`**: A whole number that can store much larger values (64 bits).

=== "Java"

    ```java
    final var aLargeNumber = 9223372036854775807L;
    ```

=== "Kotlin"

    ```kotlin
    val aLargeNumber = 9223372036854775807L
    ```

=== "TypeScript"

    There's no long type in TypeScript; `number` is used for all numbers.

=== "Dart"

    No long type in Dart; use `int` for large integers.

=== "Swift"

    ```swift
    let aLargeNumber: UInt64 = 9223372036854775807
    ```

=== "Python"
    
    Python's `int` type supports large numbers by default.

- **`Boolean`**: A value that can only be `true` or `false`. Useful for logic and conditions.

=== "Java"

    ```java
    final var isDarkMode = true;
    final var isLightMode = false;
    ```

=== "Kotlin"

    ```kotlin
    val isDarkMode = true
    val isLightMode = false
    ```

=== "TypeScript"

    ```typescript
    const isDarkMode = true;
    const isLightMode = false;
    ```

=== "Dart"

    ```dart
    const isDarkMode = true;
    const isLightMode = false;
    ```

=== "Swift"

    ```swift
    let isDarkMode = true
    let isLightMode = false
    ```

=== "Python"
    
    ```python
    isDarkMode = True
    isLightMode = False
    ```

---

### Uninitialized Variables

An *uninitialized variable* is a variable that has been declared but has not yet been given a value. In most typed languages, you must specify the data type when you declare a variable without assigning a value; this tells the compiler what kind of data the variable will hold in the future.

Here’s how to declare an uninitialized variable:

=== "Java"

    ```java
    String helloWorld;
    ```

=== "Kotlin"

    ```kotlin
    val helloWorld: String
    ```

=== "TypeScript"

    ```typescript
    let helloWorld: String;
    ```

=== "Dart"

    ```dart
    String helloWorld;
    // For typed variables, you can use final to make it immutable.
    ```

=== "Swift"

    ```swift
    var helloWorld: String
    ```

=== "Python"
    
    Python does not support uninitialized variables; you must always assign a value at declaration.

