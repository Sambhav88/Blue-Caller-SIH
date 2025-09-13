# Java Version Configuration Fix

## ❌ Problem
You're encountering this error:
```
ava: error: release version 5 not supported
Module service-app SDK 23 does not support source version 1.5.
```

This happens when there's a mismatch between:
- Project SDK (Java 23)
- Maven compiler version (trying to use Java 1.5)
- Required Java version (Java 17)

## ✅ Solutions

### Solution 1: IDE Configuration (Recommended)

#### IntelliJ IDEA
1. **Open Project Settings**
   - File → Project Structure (Ctrl+Alt+Shift+S)
   
2. **Set Project SDK**
   - Project → Project SDK → Select Java 17
   - If Java 17 not available, download it

3. **Set Language Level**
   - Project → Language Level → 17 - Sealed types, always-strict floating-point semantics

4. **Module Settings**
   - Modules → service-app → Language Level → 17

5. **Maven Settings**
   - File → Settings → Build, Execution, Deployment → Build Tools → Maven
   - Maven home directory: Use bundled Maven or point to Maven 3.8+
   - JVM for importer: Select Java 17

#### VS Code
1. **Install Java Extension Pack**
2. **Configure Java Home**
   - Ctrl+Shift+P → "Java: Configure Java Runtime"
   - Set Java 17 as default

#### Eclipse
1. **Project Properties**
   - Right-click project → Properties
   - Java Build Path → Libraries → Classpath → JRE System Library → Edit
   - Select Java 17

### Solution 2: Environment Variables

#### Windows
```cmd
# Set JAVA_HOME to Java 17 installation
set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%

# Verify
java -version
javac -version
```

#### Linux/Mac
```bash
# Add to ~/.bashrc or ~/.zshrc
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export PATH=$JAVA_HOME/bin:$PATH

# Apply changes
source ~/.bashrc

# Verify
java -version
javac -version
```

### Solution 3: Download Java 17

#### Windows
1. **Download from Oracle or OpenJDK**
   - Oracle: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
   - OpenJDK: https://adoptium.net/temurin/releases/?version=17

2. **Install and Set Environment Variables**

#### Linux (Ubuntu/Debian)
```bash
# Install OpenJDK 17
sudo apt update
sudo apt install openjdk-17-jdk

# Set default Java version
sudo update-alternatives --config java
sudo update-alternatives --config javac
```

#### Linux (CentOS/RHEL)
```bash
# Install OpenJDK 17
sudo dnf install java-17-openjdk-devel

# Set JAVA_HOME
echo 'export JAVA_HOME=/usr/lib/jvm/java-17-openjdk' >> ~/.bashrc
source ~/.bashrc
```

#### macOS
```bash
# Using Homebrew
brew install openjdk@17

# Link it
sudo ln -sfn /opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk-17.jdk

# Set JAVA_HOME
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v17)' >> ~/.zshrc
source ~/.zshrc
```

## 🔧 Maven Configuration (Already Fixed)

The pom.xml has been updated with:

```xml
<properties>
    <java.version>17</java.version>
    <maven.compiler.source>17</maven.compiler.source>
    <maven.compiler.target>17</maven.compiler.target>
    <maven.compiler.release>17</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
</properties>

<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-compiler-plugin</artifactId>
    <version>3.11.0</version>
    <configuration>
        <source>17</source>
        <target>17</target>
        <release>17</release>
        <encoding>UTF-8</encoding>
    </configuration>
</plugin>
```

## 🚀 Running the Application

After fixing Java version:

### Method 1: Using Scripts
```bash
# Windows
start.bat

# Linux/Mac
./start.sh
```

### Method 2: Manual Maven
```bash
cd backend

# Clean and compile
./mvnw clean compile

# Run application
./mvnw spring-boot:run
```

### Method 3: IDE
- Right-click on `BlueCollarServiceAppApplication.java`
- Run → Run 'BlueCollarServiceAppApplication'

## 🔍 Verification

### Check Java Version
```bash
java -version
# Should show: openjdk version "17.0.x"

javac -version
# Should show: javac 17.0.x
```

### Check Maven Compilation
```bash
cd backend
./mvnw compile
# Should compile without errors
```

### Check Application Startup
Look for these log messages:
```
Started BlueCollarServiceAppApplication in X.xxx seconds
HikariPool-1 - Start completed.
```

## 🐛 Common Issues

### 1. Multiple Java Versions
**Problem**: System has multiple Java versions
**Solution**: 
- Use `update-alternatives` (Linux)
- Set JAVA_HOME explicitly
- Use IDE-specific Java configuration

### 2. Maven Using Wrong Java
**Problem**: Maven uses different Java than command line
**Solution**:
```bash
# Set Maven Java explicitly
export MAVEN_OPTS="-Djava.home=$JAVA_HOME"
```

### 3. IDE Not Recognizing Java 17
**Problem**: IDE shows "SDK not found"
**Solution**:
- Restart IDE after installing Java 17
- Manually add Java 17 in IDE settings
- Check IDE compatibility with Java 17

### 4. Permission Issues (Linux/Mac)
**Problem**: Cannot write to Java installation directory
**Solution**:
```bash
# Fix permissions
sudo chown -R $USER:$USER $JAVA_HOME
```

## ✅ Success Indicators

You'll know it's working when:
- ✅ `java -version` shows Java 17
- ✅ `./mvnw compile` succeeds without errors
- ✅ Application starts without Java version errors
- ✅ IDE shows no compilation errors
- ✅ Backend runs on http://localhost:8080

## 📞 Alternative: Use System Maven

If Maven wrapper issues persist:

```bash
# Install system Maven
# Windows: Download from https://maven.apache.org/download.cgi
# Linux: sudo apt install maven
# Mac: brew install maven

# Use system Maven instead
cd backend
mvn clean compile
mvn spring-boot:run
```

The key is ensuring consistent Java 17 usage across your IDE, Maven, and runtime environment! 🎯