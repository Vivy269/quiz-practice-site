/* 内置题库：《算法设计与分析习题题库》（选择题 + 程序填空题） */
window.QUIZ_PRESETS = window.QUIZ_PRESETS || {};
window.QUIZ_PRESETS['algorithms'] = {
  name: '《算法设计与分析习题题库》',
  description: '选择题 25 道 + 程序填空题 10 道',
  questions: [
    {
        "type":  "choice",
        "stem":  "函数 T(n)=5n³+100n²+1 用 O 记号可表示为（　）。",
        "options":  [
                        "O(n²)",
                        "O(n³)",
                        "O(1)",
                        "(n)"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "函数 T(n)=5n³+100n² 用 O 记号可表示为（　）。",
        "options":  [
                        "O(n²)",
                        "O(n³)",
                        "O(1)",
                        "(n)"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "函数 T(n)=5n³+100n²+1 用 O 记号可表示为（　）。",
        "options":  [
                        "O(n²)",
                        "O(n³)",
                        "O(1)",
                        "(n)"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "给出 a、b、c、d、e 共 5 个字符，其出现频数（千次）分别为 [40, 13, 12, 8, 9]。按照左 0 右 1、小左大右的规则建树编码，则字符串“ace”的霍夫曼编码为（　）。",
        "options":  [
                        "1010001",
                        "1011001",
                        "0111101",
                        "0110101"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "算法是由若干条指令组成的有穷序列，而且满足以下性质（　）。\n(1) 输入：有 0 个或多个输入\n(2) 输出：至少有一个输出\n(3) 确定性：指令清晰，无歧义\n(4) 有限性：指令执行次数有限，而且执行时间有限",
        "options":  [
                        "(1)(2)(3)",
                        "(1)(2)(4)",
                        "(1)(3)(4)",
                        "(1)(2)(3)(4)"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下面是贪心算法的基本要素的是（　）。",
        "options":  [
                        "重叠子问题",
                        "构造最优解",
                        "贪心选择性质",
                        "定义最优解"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "设一组初始记录关键字序列（5，2，6，3，8），以第一个记录关键字 5 为基准进行一趟快速排序的结果为（　）。",
        "options":  [
                        "2，3，5，8，6",
                        "3，2，5，8，6",
                        "3，2，5，6，8",
                        "2，3，6，5，8"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "分治策略中，二分搜索算法的基本思想是将 n 个元素分成个数大致相同的两半，取 a[n/2] 与 x 进行比较，如果（　），则只要在数组 a 的左半部继续搜索 x。",
        "options":  [
                        "x\u003ca[n/2]",
                        "x=a[n/2]",
                        "x\u003ea[n/2]",
                        "x\u003e=a[n/2]"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "当输入规模为 n 时，算法增长率最快的是（　）。",
        "options":  [
                        "12n",
                        "100log n",
                        "2n²",
                        "3n log n"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "计算机算法的正确描述是（　）。",
        "options":  [
                        "一个算法是求特定问题的运算序列",
                        "算法是一个有穷规则的集合，规定了一个解决某一特定类型的问题的运算序列",
                        "算法是一个对任一有效输入能够停机的图灵机",
                        "一个算法，它是满足 5 个特性的程序，这 5 个特性是：有限性、确定性、可行性、有 0 个或多个输入且有 1 个或多个输出"
                    ],
        "answerIndex":  1,
        "explanation":  "注：本题参考答案存疑，建议人工复核后再使用。"
    },
    {
        "type":  "choice",
        "stem":  "在活动选择问题中，给出 6 个活动，其时间分别为 [8:00-9:30, 8:30-10:00, 11:30-14:30, 12:00-13:00, 14:00-14:40, 13:30-13:45]，则最多能安排活动数为（　）。",
        "options":  [
                        "2",
                        "3",
                        "4",
                        "5"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "在 0-1 背包问题中，若背包容量为 20，5 个物品的体积分别为 c=[15,10,2,5,8]，价格分别为 p=[16,10,6,7,9]，则该背包能容纳物品的最大总价格为（　）。",
        "options":  [
                        "22",
                        "23",
                        "25",
                        "26"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "函数 32^n+10nlog n 的渐进表达式是（　）。",
        "options":  [
                        "2^n",
                        "32^n",
                        "nlog n",
                        "10nlog n"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "适用动态规划的问题必须满足（　）。",
        "options":  [
                        "最优化原理",
                        "无前效性",
                        "最优化原理和后效性",
                        "最优化原理和无后效性"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "算法必须具备输入、输出和（　）等 5 个特性。",
        "options":  [
                        "可执行性、可移植性和可扩充性",
                        "可行性、确定性和有穷性",
                        "确定性、有穷性和稳定性",
                        "易读性、稳定性和安全性"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "以下不可以使用分治法求解的是（　）。",
        "options":  [
                        "棋盘覆盖问题",
                        "选择问题",
                        "归并排序",
                        "0/1 背包问题"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "直接或间接地调用自身的算法称为（　）。",
        "options":  [
                        "贪心算法",
                        "递归算法",
                        "迭代算法",
                        "动态规划算法"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "实现棋盘覆盖算法利用的算法是（　）。",
        "options":  [
                        "分治",
                        "贪心",
                        "动态规划",
                        "穷举"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "设一组初始记录关键字序列为（Q, H, C, Y, P, A, M, S, R, D, F, X），则按字母升序的第一趟冒泡排序结束后的结果是（　）。",
        "options":  [
                        "F, H, C, D, P, A, M, Q, R, S, Y, X",
                        "P, A, C, S, Q, D, F, X, R, H, M, Y",
                        "A, D, C, R, F, Q, M, S, Y, P, H, X",
                        "H, C, Q, P, A, M, S, R, D, F, X, Y"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "T(n) 表示当输入规模为 n 时的算法效率，以下算法效率最优的是（　）。",
        "options":  [
                        "T(n)=T(n−1)+1",
                        "T(n)=2n²",
                        "T(n)=T(n/2)+1",
                        "T(n)=3nlog n"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "下面问题（　）不能使用贪心法解决。",
        "options":  [
                        "单源最短路径问题",
                        "N 皇后问题",
                        "最小花费生成树问题",
                        "部分背包问题"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "设一组初始记录关键字为（20，15，14，18，21，36，40，10），则以 20 为基准记录的一趟快速排序结束后的结果为（　）。",
        "options":  [
                        "10，15，14，18，20，36，40，21",
                        "10，15，14，18，20，40，36，21",
                        "10，15，14，20，18，40，36，21",
                        "15，10，14，18，20，36，40，21"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "解决活动安排问题，最好用（　）算法。",
        "options":  [
                        "分治",
                        "贪心",
                        "动态规划",
                        "穷举"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "设一维数组中有 n 个数组元素，则读取第 i 个数组元素的平均时间复杂度为（　）。",
        "options":  [
                        "O(n)",
                        "O(nlog₂n)",
                        "O(1)",
                        "O(n²)"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "以下哪个不是影响程序执行时间的因素（　）。",
        "options":  [
                        "算法设计的策略",
                        "问题的规模",
                        "计算机执行指令的速度",
                        "硬盘大小"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "fill",
        "stem":  "以下算法打印形如下图示的下三角矩阵，写出缺失的代码。\n矩阵：\n1\n2 3\n4 5 6\n7 8 9 10\n11 12 13 14 15\n代码：\nmain()\n{ int i,j,a[10][10],n,k;\n  input(n);\n  k=1;\n  for(i=1; i\u003c=n; i=i+1)\n    for(j=1; ____; j=j+1)\n    { ____;\n      k=k+1;\n    }\n  for(i=1; i\u003c=n; i=i+1)\n  { print(\"换行符\");\n    for(j=1; j\u003c=i; j=j+1) print(a[i][j]);\n  }\n}",
        "blanks":  [
                       [
                           "j\u003c=i"
                       ],
                       [
                           "a[i][j]=k"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "对于给定的 n 个元素的数组 a[0..n-1]，要求从中找出第 k 小的元素。请写出缺失的代码。\nselect(int a[], int left, int right, int k)\n{ if (left \u003e= right) return a[left];\n  int i = left;\n  int j = right + 1;\n  int pivot = a[left];\n  while (1)\n  { do\n    { i = i + 1;\n    } while (____);\n    do {\n      j = j - 1;\n    } while (a[j] \u003e pivot);\n    if (i\u003e=j) break;\n    Swap(a[i], a[j]);\n  }\n  if (j - left + 1 == k) return pivot;\n  a[left] = a[j]; a[j] = pivot;\n  if (j - left + 1 \u003c k)\n    return ____;\n  else return select(a, left, j-1, k);\n}",
        "blanks":  [
                       [
                           "a[i]\u003cpivot"
                       ],
                       [
                           "select(a,j+1,right,k-j-1+left)"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "以下算法将编号“翻译”成英文。请填空。\nmain()\n{ int i,a[10], ind; long num1,num2;\n  char eng[10][6]={\"zero\",\"one\",\"two\",\"three\",\"four\",\"five\",\"six\",\"seven\",\"eight\",\"nine\"};\n  print(\"Input a num\");\n  input(num1); num2=num1; ind=0;\n  while (num2\u003c\u003e0)\n  { ____;\n    ind = ind + 1;\n    num2 = num2/10;\n  }\n  print(num1, \"English_exp:\", eng[ ____ ]);\n  for(i=ind-2; i\u003e=0; i=i-1) print(\"-\", eng[ a[i] ]);\n}",
        "blanks":  [
                       [
                           "a[ind]=num2 mod 10"
                       ],
                       [
                           "a[ind-1]"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "一个顾客买了价值 x 元的商品（不考虑角、分），并将 y 元的钱交给售货员。编写算法：在各种面值的钱币能凑充分的情况下，使售货员能用张数最少的钱币找给顾客。请写出下面 2 个空白处的缺失代码。\nmain()\n{ int i,x,y,z,a,b[7]={0,50,20,10,5,2,1},s[7];\n  input(x,y);\n  ____;\n  for(i=1; i\u003c=6; i=i+1)\n  { a=z/b[i]; s[i]=a; ____;\n  }\n  print(y,\"-\",x,\"=\",z);\n  for(i=1; i\u003c=6; i=i+1)\n    if(s[i]\u003c\u003e0) print(b[i],\"元:\",s[i]);\n}",
        "blanks":  [
                       [
                           "z=y-x"
                       ],
                       [
                           "z=z-a*b[i]"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "任给十进制的正整数，请从高位到低位逐位输出各位数字。请填入第（1）和第（2）处缺失的代码。\nmain()\n{ int n,j,i=0,a[16];\n  input(n);\n  while(n\u003e=10)\n  { ____;\n    i=i+1;\n    n=n/10;\n  }\n  a[i]=n;\n  for(j=i; j\u003e=0; j=j-1) ____;\n}",
        "blanks":  [
                       [
                           "a[i]=n mod 10"
                       ],
                       [
                           "print(a[j])"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "利用分治策略求数组 a[] 中的最大和最小元素的算法。写出缺失的代码。\nfloat a[n];\nmaxmin(int i, int j, float \u0026fmax, float \u0026fmin)\n{ int mid;\n  float lmax, lmin, rmax, rmin;\n  if(i=j)\n  { fmax=a[i];\n    fmin=a[i];\n  }\n  else if(i=j-1)\n    if(a[i]\u003ca[j])\n    { fmax=a[j]; ____;\n    }\n    else { fmax=a[i]; fmin=a[j]; }\n  else\n  { mid=(i+j)/2;\n    maxmin(i,mid,lmax,lmin);\n    ____;\n    if(lmax\u003ermax) fmax=lmax;\n    else fmax=rmax;\n    if(____) fmin=rmin;\n    else fmin=lmin;\n  }\n}",
        "blanks":  [
                       [
                           "fmin=a[j]"
                       ],
                       [
                           "maxmin(mid+1,j,rmax,rmin)"
                       ],
                       [
                           "lmin\u003ermin"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "以下算法求 X，使 X² 为一个各位数字互不相同的九位数。请填空。\nmain()\n{ long x,y1,y2;\n  int p[10],i,t,k,num=0;\n  for (x=10000; x\u003c32000; x=x+1)\n  { for(i=0; i\u003c=9; i=i+1) p[i]=1;\n    y1=x*x; y2=y1; k=0;\n    for(i=1; i\u003c=9; i=i+1)\n    { ____;\n      y2=y2/10;\n      if(____) { k=k+1; p[t]=0; }\n      else break;\n    }\n    if(____)\n    { num=num+1; print(\"No.\",num,\": x=\",x,\"x2=\",y1); }\n  }\n}",
        "blanks":  [
                       [
                           "t=y2 mod 10"
                       ],
                       [
                           "p[t]=1"
                       ],
                       [
                           "k=9"
                       ]
                   ],
        "explanation":  "注：本题参考答案存疑，建议人工复核后再使用。"
    },
    {
        "type":  "fill",
        "stem":  "以下算法用于解决三分法找石头问题，请填空。\nint WeightCoins(int coin1[], int coin2[], int n)\n{ int i=0,j=0;\n  for(i=0; i\u003cn; i++) j += coin1[i]-coin2[i];\n  count++;\n  return j;\n}\nint FindFakeCoin(int coin[], int n)\n{ int weight = 0;\n  if(n==1) return coin[0];\n  if(n==2) return coin[0]\u003ecoin[1] ? coin[0] : coin[1];\n  weight = WeightCoins(____);\n  if(weight\u003e0)\n    return FindFakeCoin(coin, (n+1)/3);\n  if(weight\u003c0)\n    return FindFakeCoin(____);\n  if(weight==0)\n    return FindFakeCoin(____);\n}",
        "blanks":  [
                       [
                           "coin, coin + (n+1)/3, (n+1)/3"
                       ],
                       [
                           "coin+(n+1)/3,(n+1)/3"
                       ],
                       [
                           "coin + ((n+1)/3) * 2, n - (((n+1)/3) * 2)"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "下面算法计算一个高精度数据与一个长整数乘积。请写出第 1-3 空白处的缺失代码。\nmain()\n{ long b,c,d;\n  int a[256],i,j,n;\n  char s1[256];\n  print(\"请输入一个高精度数据\\n\"); input(s1);\n  printf(\"请输入一个长整数\\n\");  input(c);\n  n=strlen(s1);\n  d=0;\n  for(i=0,j=n-1; i\u003cn; i++,j--)\n  { b=(____)*c+d;\n    a[i]=____;\n    d=____;\n  }\n  while(d\u003c\u003e0)\n  { a[n]=d mod 10; d=d/10; n=n+1; }\n  for(i=n-1; i\u003e=0; i--) print(a[i]);\n}",
        "blanks":  [
                       [
                           "s1[j]-48"
                       ],
                       [
                           "b mod 10"
                       ],
                       [
                           "b/10"
                       ]
                   ]
    },
    {
        "type":  "fill",
        "stem":  "利用分治策略求残缺棋盘问题的算法。请写出第（1）-（3）个空缺失的代码。\nint amount=0,Board[100][100];\nCover(int tr, int tc, int dr, int dc, int size)\n// tr 子棋盘左上角方格所在行，tc 子棋盘左上角方格所在列\n// dr 残缺方格所在行，dc 残缺方格所在列，size 棋盘的行数或列数\n{ int s,t;\n  if(size\u003c2) ____;\n  amount=amount+1;  t=amount;  s=size/2;\n  if(dr\u003ctr+s and ____) // 残缺方格在左上棋盘\n  { Cover(tr,tc,dr,dc,s);\n    Board[tr+s-1][tc+s]=t;\n    ____;\n    Board[tr+s][tc+s]=t;\n    Cover(tr,tc+s,tr+s-1,tc+s,s);\n    Cover(tr+s,tc,tr+s,____,s);\n    Cover(tr+s,tc+s,tr+s,tc+s,s);\n  }\n  ……\n}\n（参考答案未给出第(1)空 return，且第三项对应代码中的第(5)空）",
        "blanks":  [
                       [
                           "return"
                       ],
                       [
                           "dc\u003ctc+s"
                       ],
                       [
                           "Board[tr+s][tc+s-1]=t"
                       ],
                       [
                           "tc+s-1"
                       ]
                   ],
        "explanation":  "注：本题参考答案存疑，建议人工复核后再使用。"
    }
]
};