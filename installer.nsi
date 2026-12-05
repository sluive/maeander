Unicode true
!include "MUI2.nsh"
!define APP "maeander"
!define VER "1.0.0"
!define LICENSE_KEY "MAEANDER-EVAL-1.0-7F3A9C2E" ; maeander Evaluation License 1.0 - see LICENSE
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP}"
Name "${APP} ${VER}"
OutFile "dist/maeander-Setup-${VER}-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\${APP}"
InstallDirRegKey HKCU "Software\${APP}" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define MUI_ICON "dist/.icon-ico/icon.ico"
!define MUI_UNICON "dist/.icon-ico/icon.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\maeander.exe"
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
Section "Install"
  SetOutPath "$INSTDIR"
  File /r "dist/win-unpacked/*.*"
  File "/oname=maeander.ico" "dist/.icon-ico/icon.ico"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateDirectory "$SMPROGRAMS\${APP}"
  CreateShortCut "$SMPROGRAMS\${APP}\maeander.lnk" "$INSTDIR\maeander.exe" "" "$INSTDIR\maeander.ico"
  CreateShortCut "$SMPROGRAMS\${APP}\Uninstall.lnk" "$INSTDIR\Uninstall.exe"
  CreateShortCut "$DESKTOP\maeander.lnk" "$INSTDIR\maeander.exe" "" "$INSTDIR\maeander.ico"
  WriteRegStr HKCU "Software\${APP}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\${APP}" "License" "${LICENSE_KEY}"
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "${APP}"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\maeander.ico"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
  ; "Open with" entry for .cif / .xyz (does not take over the default program)
  WriteRegStr HKCU "Software\Classes\maeander.structure" "" "Molecular structure"
  WriteRegStr HKCU "Software\Classes\maeander.structure\DefaultIcon" "" "$INSTDIR\maeander.ico"
  WriteRegStr HKCU "Software\Classes\maeander.structure\shell\open\command" "" '"$INSTDIR\maeander.exe" "%1"'
  WriteRegStr HKCU "Software\Classes\.cif\OpenWithProgids" "maeander.structure" ""
  WriteRegStr HKCU "Software\Classes\.xyz\OpenWithProgids" "maeander.structure" ""
SectionEnd
Section "Uninstall"
  Delete "$DESKTOP\maeander.lnk"
  RMDir /r "$SMPROGRAMS\${APP}"
  DeleteRegValue HKCU "Software\Classes\.cif\OpenWithProgids" "maeander.structure"
  DeleteRegValue HKCU "Software\Classes\.xyz\OpenWithProgids" "maeander.structure"
  DeleteRegKey HKCU "Software\Classes\maeander.structure"
  DeleteRegKey HKCU "${UNKEY}"
  DeleteRegKey HKCU "Software\${APP}"
  RMDir /r "$INSTDIR"
SectionEnd
