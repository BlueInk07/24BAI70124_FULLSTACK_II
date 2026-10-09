import java.util.Scanner;
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println("You entered: " + n);

        int a = 10;
        long b = a;
        System.out.println("b: " + b);
        sc.close();
    }
}