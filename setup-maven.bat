@echo off
echo @echo off > backend\mvnw.cmd
echo setlocal >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo set MAVEN_PROJECTBASEDIR=%%MAVEN_BASEDIR%% >> backend\mvnw.cmd
echo if not "%%MAVEN_PROJECTBASEDIR%%"=="" goto endDetectBaseDir >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo set EXEC_DIR=%%CD%% >> backend\mvnw.cmd
echo set WDIR=%%EXEC_DIR%% >> backend\mvnw.cmd
echo :findBaseDir >> backend\mvnw.cmd
echo IF EXIST "%%WDIR%%"\\.mvn goto baseDirFound >> backend\mvnw.cmd
echo cd .. >> backend\mvnw.cmd
echo IF "%%WDIR%%"=="%%CD%%" goto baseDirNotFound >> backend\mvnw.cmd
echo set WDIR=%%CD%% >> backend\mvnw.cmd
echo goto findBaseDir >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo :baseDirNotFound >> backend\mvnw.cmd
echo set MAVEN_PROJECTBASEDIR=%%EXEC_DIR%% >> backend\mvnw.cmd
echo cd "%%EXEC_DIR%%" >> backend\mvnw.cmd
echo goto endDetectBaseDir >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo :baseDirFound >> backend\mvnw.cmd
echo set MAVEN_PROJECTBASEDIR=%%WDIR%% >> backend\mvnw.cmd
echo cd "%%EXEC_DIR%%" >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo :endDetectBaseDir >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo IF NOT EXIST "%%MAVEN_PROJECTBASEDIR%%"\.mvn\wrapper\maven-wrapper.jar goto noMaven >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo set MAVEN_CMD="%%JAVA_HOME%%\bin\java" >> backend\mvnw.cmd
echo if not defined JAVA_HOME set MAVEN_CMD=java >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo %%MAVEN_CMD%% -cp "%%MAVEN_PROJECTBASEDIR%%\.mvn\wrapper\maven-wrapper.jar" org.apache.maven.wrapper.MavenWrapperMain %%* >> backend\mvnw.cmd
echo goto end >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo :noMaven >> backend\mvnw.cmd
echo echo Maven wrapper not found. Using system maven... >> backend\mvnw.cmd
echo mvn %%* >> backend\mvnw.cmd
echo. >> backend\mvnw.cmd
echo :end >> backend\mvnw.cmd