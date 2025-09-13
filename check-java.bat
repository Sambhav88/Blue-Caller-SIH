@echo off
echo Checking Java Configuration...
echo.

echo JAVA_HOME: %JAVA_HOME%
echo.

echo Java Version:
java -version
echo.

echo Java Compiler Version:
javac -version
echo.

echo Maven Version:
mvn -version 2>nul || echo Maven not found in PATH
echo.

echo Current Directory:
cd
echo.

echo Checking project Java settings...
if exist "backend\pom.xml" (
    echo Found pom.xml
    findstr "java.version" backend\pom.xml
) else (
    echo pom.xml not found
)

echo.
echo If you see Java 17 above, you're ready to run the application!
echo If not, see JAVA_VERSION_FIX.md for solutions.
pause