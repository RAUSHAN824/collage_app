
#include<stdio.h>

int factorial(int);

int factorial( int n)
    {
        if (n==0||n==1)
           return 1;
        else
           return n * factorial(n-1);

    }

    int main ()
    {

        int num,a;

        printf("Enter the positive number to find factorial");
        scanf("%d",&num);

       a = factorial(num);
       printf("the factorial %d ",a);
       return 0;
    }

    

