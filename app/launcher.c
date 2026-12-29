#include <windows.h>
#include <shellapi.h>
#include <stdio.h>
int WINAPI wWinMain(HINSTANCE h,HINSTANCE prev, PWSTR cmd,int show){
 WCHAR dst[32768],args[32768]; DWORD n=GetEnvironmentVariableW(L"LOCALAPPDATA",dst,32000);
 if(!n||n>=32000)return 1;
 wcscat(dst,L"\\GuanxiangStudy");CreateDirectoryW(dst,NULL);wcscat(dst,L"\\study-v400.html");
 HRSRC r=FindResourceW(h,MAKEINTRESOURCEW(11),RT_RCDATA);
 DWORD size=SizeofResource(h,r),w=0;void *buf=LockResource(LoadResource(h,r));
 HANDLE f=CreateFileW(dst,GENERIC_WRITE,0,NULL,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,NULL);
 if(f==INVALID_HANDLE_VALUE||!WriteFile(f,buf,size,&w,NULL)||w!=size){MessageBoxW(NULL,L"Cannot write study file",L"Guanxiang",MB_OK);return 2;}
 CloseHandle(f);
 if(!wcscmp(cmd,L"--extract"))return 0;
 WCHAR url[32768];wcscpy(url,dst);for(WCHAR *s=url;*s;s++)if(*s==92)*s=47;
 swprintf(args,32768,L"--app=\"file:///%ls\"",url);
 if((INT_PTR)ShellExecuteW(NULL,L"open",L"msedge.exe",args,NULL,SW_SHOWNORMAL)<=32)ShellExecuteW(NULL,L"open",dst,NULL,NULL,SW_SHOWNORMAL);
 return 0;
}
