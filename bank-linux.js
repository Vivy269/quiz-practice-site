/* 内置题库：《Linux 期末习题汇总》 */
window.QUIZ_PRESETS = window.QUIZ_PRESETS || {};
window.QUIZ_PRESETS['linux'] = {
  name: '《Linux 期末习题汇总》',
  description: '单选题 99 道 + 填空题 86 道',
  questions: [
    {
        "type":  "choice",
        "stem":  "下列发行版中，不是Linux的是（）。",
        "options":  [
                        "Fedora",
                        "Debian",
                        "Windows Vista",
                        "SuSe"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "下列发行版中，属于Linux的是（）。",
        "options":  [
                        "Ubuntu",
                        "FreeBsd",
                        "Windows 8",
                        "Gnome"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "下列发行版中，不是Linux的是（）。",
        "options":  [
                        "Ubuntu",
                        "FreeBsd",
                        "CentOS",
                        "PCLinuxOS"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "Linux内核1.0的发布时间是（）。",
        "options":  [
                        "1991",
                        "1993",
                        "1992",
                        "1994"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下列关于Linux发行版的描述，正确的是（）。",
        "options":  [
                        "不同的Linux发行版的作者都是Linus Torvalds",
                        "不同的Linux发行版都是同样的，只是名字不一样",
                        "不同Linux发行版都有着不同的风格和特点",
                        "所有的Linux发行版的桌面环境都是GNOME"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "下列（）不是Linux的特点。",
        "options":  [
                        "多任务",
                        "单用户",
                        "设备独立性",
                        "开放性"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "有关GPL的描述错误的是（）",
        "options":  [
                        "GPL主要是保证软件对所有用户来说是自由的",
                        "GPL和软件是否免费无关",
                        "GPL是Linus Torvalds在开发Linux时提出的",
                        "GPL中文意思是通用公共许可证"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "Linux操作系统内核创始人是（）",
        "options":  [
                        "Bill.Gates",
                        "Richard Stallman",
                        "Torvalds",
                        "Dennis M.Ritchie"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "以下的Linux内核版本中，（）属于稳定版。",
        "options":  [
                        "2.0.36",
                        "2.1.23",
                        "2.3.11",
                        "2.5.0"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "Linux利用交换分区空间来提供虚拟内存，交换分区的文件系统类型必须是（）",
        "options":  [
                        "ext4",
                        "ext3",
                        "fat",
                        "swap"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "Linux根分区的大小为()比较合适。",
        "options":  [
                        "512KB",
                        "5GB",
                        "1MB",
                        "和内存同样的大小"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "Linux的安装过程中磁盘分区选项不包括()。",
        "options":  [
                        "自动分区",
                        "Disk Druid手工分区",
                        "使用已存在的Windows分区",
                        "使用已存在的Linux分区"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "Linux安装界面中不包含()。",
        "options":  [
                        "如果以图形化模式安装或升级Linux，按Enter键",
                        "如果以文本模式安装或升级Linux，输入“Linux text”，然后按Enter键",
                        "用列出的功能键来获取更多的信息",
                        "Setup图标"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "Linux安装时，下面哪种说法不正确()。",
        "options":  [
                        "在安装了Windows的计算机上，可以再安装一个Linux系统",
                        "在安装了Linux的计算机上，可以再安装一个Linux系统",
                        "如果硬盘没有分区，Linux的安装光盘无法启动",
                        "如果硬盘没有分区，Linux会先分区，再安装"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "Linux安装时，下面哪种说法不正确()。",
        "options":  [
                        "在进入Windows之后，放入Linux光盘，并等待其自动安装",
                        "重新启动计算机，将光盘放入，并设置成光盘启动",
                        "安装时，在分区的时候如果选择清空整个硬盘，则硬盘上原有分区会消失",
                        "安装完成后，grub可以识别大多数操作系统并将其加入启动选择列表"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "下列关于GRUB的描述，不正确的是()。",
        "options":  [
                        "GRUB不能引导Windows操作系统",
                        "GRUB可以引导Windows操作系统",
                        "GRUB的系统选择菜单在配置文件/boot/grub/menu.lst里面可以更改",
                        "GRUB的系统选择菜单里面可以有多个操作系统选项"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "通常Linux的安装至少需要两个分区，分别是()。",
        "options":  [
                        "/和/root",
                        "/root和/home",
                        "/home和/usr",
                        "根分区和交换分区"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "若一台计算机的内存为128MB，则交换分区的大小推荐是()。",
        "options":  [
                        "64MB",
                        "128MB",
                        "256MB",
                        "512MB"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "重新启动Linux系统应使用()命令实现。",
        "options":  [
                        "reboot",
                        "poweroff",
                        "init 0",
                        "restart"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "关闭Linux系统（不重启）可使用命令()。",
        "options":  [
                        "Ctrl+Alt+Del",
                        "halt",
                        "shutdown-r now",
                        "reboot"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "设用户someone当前所在目录为/usr/local，输入cd命令后，用户当前所在目录为（）。",
        "options":  [
                        "/home",
                        "/root",
                        "/home/someone",
                        "/usr/local"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "设超级用户root当前所在目录为/usr/local,键入cd命令后,用户当前所在目录为（）。",
        "options":  [
                        "/home",
                        "/root",
                        "/home/root",
                        "/usr/local"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "在使用mkdir命令创建新的目录时，在其父目录不存在时先创建父目录的选项是（）。",
        "options":  [
                        "-m",
                        "-d",
                        "-f",
                        "-p"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "建立一个新文件可以使用的命令为（）。",
        "options":  [
                        "chmod",
                        "more",
                        "cp",
                        "touch"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "Linux系统中切换目录使用的命令是（）。",
        "options":  [
                        "pwd",
                        "ls",
                        "cp",
                        "cd"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "怎样显示当前目录（）。",
        "options":  [
                        "pwd",
                        "cd",
                        "who",
                        "ls"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "删除文件的命令是（）。",
        "options":  [
                        "mkdir",
                        "rm",
                        "mv",
                        "remove"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "命令行编辑时快捷键Ctrl+E的作用是（）",
        "options":  [
                        "清空至行首",
                        "清空至行尾",
                        "回到行首",
                        "回到行尾"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "取消本次命令编辑的快捷键是（）",
        "options":  [
                        "Ctrl+C",
                        "Ctrl+L",
                        "Ctrl+U",
                        "Ctrl+K"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "超级用户的命令提示符为（）",
        "options":  [
                        "$",
                        "#",
                        "?",
                        "@"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "下列变量名中有效的shell变量名是（）",
        "options":  [
                        "-2-time",
                        "_2$3",
                        "tryst_no_1",
                        "2004file"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "通过在变量名前加一个 （） 符合可以引用变量的值",
        "options":  [
                        "~",
                        "#",
                        "$",
                        "\u0026"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "shell从环境变量 （） 中查找命令的目录列表。该环境变量中包含有带冒号分隔符的字符串，这些字符串指向包含所使用命令的目录。",
        "options":  [
                        "HOME",
                        "LOGNAME",
                        "PATH",
                        "PWD"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "下面哪个命令是用来定义shell的全局变量（）",
        "options":  [
                        "exportfs",
                        "alias",
                        "exports",
                        "export"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "shell脚本中用来读取文件内各个域的内容并将其赋值给shell变量的命令是（）",
        "options":  [
                        "fold",
                        "join",
                        "tr",
                        "read"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "在vi编辑编辑器里，命令“dd”用来删除当前的（）",
        "options":  [
                        "行",
                        "变量",
                        "字",
                        "字符"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "vi中哪条命令是不保存强制退出（）",
        "options":  [
                        ":wq",
                        ":wq!",
                        ":q!",
                        ":quit"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "末行模式的标志符号是（）",
        "options":  [
                        ":",
                        ";",
                        "?",
                        "/"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "在光标所在行的下面新开一行用哪个命令（）",
        "options":  [
                        "i",
                        "I",
                        "o",
                        "O"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "哪一个不是文本编辑器()",
        "options":  [
                        "vi",
                        "gedit",
                        "gcc",
                        "emacs"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "增加一个用户使用的命令是（）。",
        "options":  [
                        "useradd",
                        "usermod",
                        "addaccount",
                        "groupadd"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "Linux中权限最大的账户是（）。",
        "options":  [
                        "admin",
                        "root",
                        "guest",
                        "super"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "创建一个普通新用户之后，该用户的家目录在（）目录内。",
        "options":  [
                        "/home",
                        "/root",
                        "/share",
                        "/usr"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "如果使用一个普通账户telnet远程登录到Linux系统中，如何改变身份以root权限管理系统（）。",
        "options":  [
                        "chusr",
                        "chgrp",
                        "chmod",
                        "su"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "（）目录是存放用户密码信息的地方。",
        "options":  [
                        "/etc",
                        "/vat",
                        "/dev",
                        "/boot"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "下面（）可以删除一个用户并同时删除用户的主目录",
        "options":  [
                        "rmusr -r",
                        "deluser -r",
                        "userdel -r",
                        "usermgr -r"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "在/etc/group中有一行student::600:z3,l4,w5，有（）用户在student组里",
        "options":  [
                        "3",
                        "4",
                        "5",
                        "不知道"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "使用useradd命令指定用户的主目录需要（）参数",
        "options":  [
                        "-g",
                        "-d",
                        "-u",
                        "-s"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "临时禁止user02用户登录系统，可以采用（）方法。",
        "options":  [
                        "修改user02用户的登录shell环境",
                        "删除user02用户的主目录",
                        "修改user02用户的账号到期日期",
                        "文件/etc/passwd中用户名 user02的一行前加#【原作答】A（错误）"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下面关于passwd命令的说法中，不正确的选项是（）",
        "options":  [
                        "普通用户可以利用passwd命令修改自己的密码",
                        "超级用户可以利用passwd命令修改自己和其他用户的密码",
                        "普通用户不可以利用passwd命令修改其他用户的密码",
                        "普通用户可以利用passwd命令修改自己和其他用户的密码"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "所有的Linux文件和目录都具有拥有权和许可权，现在我们有一名为fido的文件，并用chmod 551 fido 对其进行许可权的修改，我们用 ls -al查看到如下的几个文件许可权信息，问（）的许可权是fido文件的。",
        "options":  [
                        "-rwxr-xr-x",
                        "-rwxr--r--",
                        "-r--r--r--",
                        "-r-xr-x--x"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "Linux文件系统的目录结构是一棵倒挂的树，文件都按其作用分门别类地放在相关的目录中。现有一个外部设备文件，我们应该将其放在（）目录中。",
        "options":  [
                        "/bin",
                        "/etc",
                        "/dev",
                        "lib"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "用命令ls -al显示出文件ff的描述如下所示： -rwxr-xr--1 root root 599 Cec 10 17:12 ff 由此可知文件ff的类型为（）。",
        "options":  [
                        "普通文件",
                        "硬链接",
                        "目录",
                        "符号链接"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "字符设备文件类型的标志是（）。",
        "options":  [
                        "p",
                        "c",
                        "s",
                        "l"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "下列关于链接描述，错误的是（）。",
        "options":  [
                        "硬链接就是让链接文件的i节点号指向被链接文件的i节点",
                        "硬链接和符号链接都是产生一个新的i节点",
                        "链接分为硬链接和符号链接",
                        "硬链接不能链接目录文件"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "Linux文件权限中保存了（）信息。",
        "options":  [
                        "文件所有者的权限",
                        "文件所有者所在组的权限",
                        "其他用户的权限",
                        "以上都包括"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "某文件的组外成员的权限为只读；所有者有全部权限；组内的权限为读与写，则该文件的权限为（）。",
        "options":  [
                        "467",
                        "674",
                        "476",
                        "764"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "系统中有用户user1和user2，同属于users组。在user1用户目录下有一文件file1，它拥有644的权限，如果user2用户想修改user1用户目录下的file1文件，应拥有（）权限。",
        "options":  [
                        "744",
                        "664",
                        "646",
                        "746"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "文件exer1的访问权限为 rw-r--r--，现要增加所有用户的执行权限和同组用户的写权限，下列命令正确的是（）。",
        "options":  [
                        "chmod a+x,g+w exer1",
                        "chmod 765 exer1",
                        "chmod o+x exer1",
                        "chmod g+w exer1"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限为-rwxr--r--，那么该文件的权限号码为（）。",
        "options":  [
                        "755",
                        "744",
                        "700",
                        "711【原作答】D（错误）"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限为-rwxrwxrwx，那么该文件的权限号码为（）。",
        "options":  [
                        "755",
                        "744",
                        "700",
                        "777"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限号码为741，那么该文件的权限为（）。",
        "options":  [
                        "-rwxrwxrwx",
                        "-rwxr---x",
                        "-rwxrw---x",
                        "-rwxr---w-"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "用ls -al命令列出下面的文件列表，（）文件是符号链接文件。",
        "options":  [
                        "-rw-rw-rw- 2 hel users 56 Sep 09 11:05 hello",
                        "-rwxrwxrwx 2 hel users 56 Sep 09 11:05 goodbye",
                        "drwxr--r-- 1 hel users 1024 Sep 10 08:10 zhang",
                        "lrwxr--r-- 1 hel users 2024 Sep 12 08:12 cheng"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "要在系统启动时自动挂载一个特定的分区，应该编辑下面哪个文件？ （）",
        "options":  [
                        "/etc/mount",
                        "/etc/fstab",
                        "/etc/filesystem",
                        "/etc/mtab"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "假定kernel支持vfat分区，下面哪一个操作是将/dev/hda1，一个Windows分区加载到/win目录？ （）",
        "options":  [
                        "mount -t windows /win /dev/hda1",
                        "mount -fs=msdos /dev/hda1 /win",
                        "mount -s win /dev/hda1 /win",
                        "mount –t vfat /dev/hda1 /win"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "请选择关于/etc/fstab的正确描述 （）",
        "options":  [
                        "启动系统后，由系统自动产生",
                        "用于管理文件系统信息",
                        "用于设置命名规则，是否使用可以用TAB来命名一个文件",
                        "保存硬件信息"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "存放Linux基本命令的目录是什么？ （）",
        "options":  [
                        "/bin",
                        "/tmp",
                        "/lib",
                        "/root"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "对于普通用户创建的新目录，哪个是缺省的访问权限？ （）",
        "options":  [
                        "rwxr-xr-x",
                        "rw-rwxrw-",
                        "rwxrw-rw-",
                        "rwxrwxrw-【原作答】D（错误）"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "在一个新分区上建立文件系统应该使用命令 （）",
        "options":  [
                        "fdisk",
                        "makefs",
                        "mkfs",
                        "format"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "分区类型的ID为82，具体表示哪种文件系统？ （）",
        "options":  [
                        "ext2",
                        "ntfs",
                        "swap",
                        "fat"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "ssh的端口号是 ()",
        "options":  [
                        "22",
                        "23",
                        "67",
                        "69"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "telnet的端口号是 ()",
        "options":  [
                        "22",
                        "23",
                        "67",
                        "69"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "在Linux下ping命令用来 ()",
        "options":  [
                        "显示文件大小",
                        "测试网络是否可达",
                        "显示操作系统版本",
                        "实现路由跟踪"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "在Linux下主机通过局域网接入互联网需要配置 ()",
        "options":  [
                        "ip地址与子网掩码",
                        "网关",
                        "DNS服务器",
                        "以上选项都是"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下列提法中，不属于ifconfig命令作用范围的是 ()",
        "options":  [
                        "配置本地回环地址",
                        "配置网卡的IP地址",
                        "激活网络适配器",
                        "加载网卡到内核中"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下列文件中，包含了主机名到IP地址的映射关系的文件是 ()",
        "options":  [
                        "/etc/HOSTNAME",
                        "/etc/hosts",
                        "/etc/resolv.conf",
                        "/etc/networks"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "当我们与某远程网络连接不上时，就需要跟踪路由查看，以便了解在网络的什么位置出现了问题，满足该目的的命令是 ()",
        "options":  [
                        "ping",
                        "ifconfig",
                        "traceroute",
                        "netstat"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "实现从IP地址到以太网MAC地址转换的命令为 ()",
        "options":  [
                        "ping",
                        "ifconfig",
                        "arp",
                        "traceroute"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "局域网的网络地址192.168.1.0/24，局域网连接其它网络的网关地址是192.168.1.1。主机192.168.1.20访问172.16.1.0/24网络时，其路由设置正确的是 ()",
        "options":  [
                        "route add -net 192.168.1.0 gw 192.168.1.1 netmask 255.255.255.0",
                        "route add -net 172.16.1.0 gw 192.168.1.1 netmask 255.255.255.0",
                        "route add -net 172.16.1.0 gw 172.16.1.1 netmask 255.255.255.0",
                        "route add default 192.168.1.0 netmask 172.168.1.1"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "在Linux中，一般用 () 命令来查看网络接口的状态 ()",
        "options":  [
                        "ping",
                        "ipconfig",
                        "winipcfg",
                        "ifconfig"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "如果忘记了 ls 命令的用法，可以采用（）命令获得帮助。",
        "options":  [
                        "? ls",
                        "help ls",
                        "man ls",
                        "get ls"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "如果当前目录是 /home/sea/china，那么“china”的父目录是哪个目录？",
        "options":  [
                        "/home/sea",
                        "/home",
                        "/",
                        "/seas"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "用 ls -al 命令列出下面的文件列表，哪个文件是符号链接文件？",
        "options":  [
                        "-rw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 hello",
                        "-rw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 goodbye",
                        "drwx- - - - - - - - 2 hel-s users 56 Sep 09 11:05 zhang",
                        "lrw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 cheng"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "要查看当前所在的目录，应使用的命令是（）。",
        "options":  [
                        "pwd",
                        "ls",
                        "ls -l",
                        "ls -A"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "用长格式形式使用 ls 命令列出当前目录下的文件和目录，命令是（）。",
        "options":  [
                        "ls -a",
                        "ls -A",
                        "cd",
                        "ls -l"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "在当前目录下，创建测试目录 test 的命令是（）。",
        "options":  [
                        "touch test",
                        "rmdir test",
                        "mkdir test",
                        "rm test"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "在当前目录创建一个新的空文件 newfile，命令是（）。",
        "options":  [
                        "mkdir newfiel",
                        "touch newfile",
                        "rmdir newfile",
                        "rm newfile"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "利用 cp 命令复制系统文件 /etc/profile 到当前目录下，命令是（）。",
        "options":  [
                        "# cp /etc/profile /",
                        "# cp /etc/profile ./",
                        "# cp / /etc/profile",
                        "# cp ./ /etc/profile"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "复制文件 profile 到一个新文件 profile.bak，作为备份，命令是（）。",
        "options":  [
                        "cp profile profile.bak",
                        "cp profile1.bak profile",
                        "mv profile profile.bak",
                        "mv profile.bak profile"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "删除 test 子目录下的所有文件，命令是（）。",
        "options":  [
                        "# rm -rf test",
                        "# rmdir test",
                        "# rmdir -r test",
                        "# mkdir -r test"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "用 less 命令分屏查看文件 profile 的内容，命令是（）。",
        "options":  [
                        "# less profile",
                        "# profile less",
                        "# more profile",
                        "# profile more"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "Linux 文件系统的目录结构是一棵倒挂的树，文件都按其作用分门别类地存放在相关的目录中。现在有一个外部设备文件，我们应该将其放在（）目录中。",
        "options":  [
                        "/bin",
                        "/etc",
                        "/dev",
                        "lib"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "请选择关于 /etc/fstab 的正确描述（）。",
        "options":  [
                        "启动系统后，由系统自动产生",
                        "用于管理文件系统信息",
                        "用于设置命名规则，是否使用可以用 TAB 来命名文件",
                        "保存硬件信息"
                    ],
        "answerIndex":  1
    },
    {
        "type":  "choice",
        "stem":  "假定 Kernel 支持 vfat 分区，下面哪个操作是将 /dev/hda1（一个 Windows 分区）加载至 /win 目录？",
        "options":  [
                        "mount -t windows /win /dev/hda1",
                        "mount -fs=msdos /dev/hda1 /win",
                        "mount -s win /dev/hda1 /win",
                        "mount -t vfat /dev/hda1 /win"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "哪个目录存放用户密码信息？",
        "options":  [
                        "/etc",
                        "/var",
                        "/dev",
                        "/boot"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "choice",
        "stem":  "用户登录系统后首先进入下列哪个目录？",
        "options":  [
                        "/home",
                        "/root 的主目录",
                        "/usr",
                        "用户自己的根目录【原作答】A（错误）"
                    ],
        "answerIndex":  3
    },
    {
        "type":  "choice",
        "stem":  "下列哪个参数可以删除一个用户并同时删除用户的主目录？",
        "options":  [
                        "rmusr -r",
                        "deluser -r",
                        "userdel -r",
                        "usermgr -r"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "系统管理员应该采用哪些安全措施？",
        "options":  [
                        "把 root 密码告诉每一位用户",
                        "设置 Telnet 服务来提供远程系统维护",
                        "经常检测账户数量、内存信息和磁盘信息",
                        "当员工辞职后，立刻删除该用户账户"
                    ],
        "answerIndex":  2
    },
    {
        "type":  "choice",
        "stem":  "下列哪个命令可以用来检测用户 lisa 的信息？",
        "options":  [
                        "finger lisa",
                        "grep lisa /etc/password",
                        "find lisa /etc/password",
                        "who lisa"
                    ],
        "answerIndex":  0
    },
    {
        "type":  "fill",
        "stem":  "Linux一般有3个主要部分：____、命令解释层（Shell或其他操作环境）、实用工具。",
        "answers":  [
                        [
                            "内核"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux默认的系统管理员账号是____。",
        "answers":  [
                        [
                            "root"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux内核的源代码主要用____语言编写，只有部分与驱动相关的用汇编语言编写。",
        "answers":  [
                        [
                            "C",
                            "C语言"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种：____和发行版",
        "answers":  [
                        [
                            "内核版"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种：内核版和____",
        "answers":  [
                        [
                            "发行版"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种，____是指在Linus领导下的内核小组开发维护的系统内核的版本号",
        "answers":  [
                        [
                            "内核版"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种，____是指是一些组织和公司根据自己发行版的不同而自定的版本号",
        "answers":  [
                        [
                            "发行版"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux内核版本的版本号格式通常为\"____.次版本号.修正号\"",
        "answers":  [
                        [
                            "主版本号"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "次版本有稳定版本和测试版本，当次版本为偶数表示____版本",
        "answers":  [
                        [
                            "稳定"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "次版本有稳定版本和测试版本，当次版本为奇数表示____版本",
        "answers":  [
                        [
                            "测试"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "安装Linux最少需要两个分区，分别是____分区和根分区。",
        "answers":  [
                        [
                            "swap(交换)",
                            "swap",
                            "交换"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "安装Linux最少需要两个分区，分别是swap(交换)分区和____分区。",
        "answers":  [
                        [
                            "根"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "目前常用的硬盘主要有两大类：IDE接口硬盘和____接口硬盘",
        "answers":  [
                        [
                            "SCSI"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "IDE0接口上的主盘的设备文件为/dev/____",
        "answers":  [
                        [
                            "hda"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "SCSI接口上的主盘的设备文件为/dev/____",
        "answers":  [
                        [
                            "sda"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "IDE接口上主盘的第1个主分区的设备文件为/dev/____",
        "answers":  [
                        [
                            "hda1"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "/dev目录下“hd”打头的设备是____接口硬盘，“sd”打头的设备是SCSI接口硬盘",
        "answers":  [
                        [
                            "IDE"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "/dev目录下“hd”打头的设备是IDE接口硬盘，“sd”打头的设备是____接口硬盘",
        "answers":  [
                        [
                            "SCSI"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "如果一个硬盘是接在IDE接口2的第一块硬盘，请问这个硬盘的第一个逻辑驱动器的代号为____",
        "answers":  [
                        [
                            "hdc5"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "CentOS使用____作为默认安装的引导装载程序",
        "answers":  [
                        [
                            "GRUB"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中命令区分大小写。在命令行中，可以使用____tab键来自动补齐命令。",
        "answers":  [
                        [
                            "Tab"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "如果要在一个命令行上输入和执行多条命令，可以使用____来分隔命令。",
        "answers":  [
                        [
                            "分号"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "要使程序以后台方式执行，只需要在要执行的命令后跟上一个“____”符号。",
        "answers":  [
                        [
                            "\u0026"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "断开一个长命令行，可以使用____，以将一个较长的命令分成多行表达，增强命令的可读性。",
        "answers":  [
                        [
                            "\\"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，用“.”代表____目录",
        "answers":  [
                        [
                            "当前"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，用“~”代表用户的____目录",
        "answers":  [
                        [
                            "家 （home）",
                            "家",
                            "home"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____命令用于显示用户当前所在的目录",
        "answers":  [
                        [
                            "pwd"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用于滚屏显示文件内容或是将多个文件合并成一个文件",
        "answers":  [
                        [
                            "cat"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用于查看系统的进程",
        "answers":  [
                        [
                            "ps"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用来查看系统内存，虚拟内存的大小及占用情况",
        "answers":  [
                        [
                            "free"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "将前一个命令的标准输出作为后一个命令的标准输入，称之为 ____",
        "answers":  [
                        [
                            "管道"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在shell编程时，使用方括号表示测试条件的规则是：方括号两边有 ____",
        "answers":  [
                        [
                            "空格"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "shell脚本中用字符 ____ 表示注释",
        "answers":  [
                        [
                            "#"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "错误重定向的符号是 ____",
        "answers":  [
                        [
                            "2\u003e"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "使用 ____ 符号匹配任意多个字符（0个或多个）",
        "answers":  [
                        [
                            "*"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在vi编辑环境下，使用 ____ 键进行模式转换",
        "answers":  [
                        [
                            "esc"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "复制当前行整行的内容到剪贴板的命令是 ____",
        "answers":  [
                        [
                            "yy"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "正则表达式一般以 ____ 为单位处理",
        "answers":  [
                        [
                            "行"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "正则表达式中用字符 ____ 指向一行的开头",
        "answers":  [
                        [
                            "^"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "shell脚本中，if选择结构要以 ____ 语句结尾",
        "answers":  [
                        [
                            "fi"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "如果只是禁止用户帐户登录系统，可将其启动shell设置为/bin/false或者/dev/null或 ____",
        "answers":  [
                        [
                            "/sbin/nologin"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "可将/etc/passwd文件或/etc/shadow文件中关于user1帐户的passwd域的第一个字符前面加上一个 ____ 字符，达到禁用帐户的目的",
        "answers":  [
                        [
                            "*"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "root用户的UID为 ____",
        "answers":  [
                        [
                            "0"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "普通用户的UID可以在创建时由管理员指定，如果不指定，用户的UID默认从 ____ 开始顺序编号",
        "answers":  [
                        [
                            "1000"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，创建用户帐户的同时也会创建一个与用户同名的组群，该组群是用户的 ____（私有组群）",
        "answers":  [
                        [
                            "主组群"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，所创建的用户帐户及其相关信息（密码除外）均放在 ____ 配置文件中。",
        "answers":  [
                        [
                            "/etc/passwd"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____ 是具有相同特性的用户的逻辑集合",
        "answers":  [
                        [
                            "用户组"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "每一个用户都有一个唯一的身份标识，用来表示用户的数字标识符称为 ____",
        "answers":  [
                        [
                            "UID"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "超级用户提示符是 ____",
        "answers":  [
                        [
                            "#"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "普通用户提示符是 ____",
        "answers":  [
                        [
                            "$"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件系统是采用阶层式的树状目录结构，在该结构中的最上层是____ 目录。(填中文)",
        "answers":  [
                        [
                            "根"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，以____ 方式访问设备。",
        "answers":  [
                        [
                            "文件"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件类型有四类，分别是普通文件、设备文件、____ 文件、链接文件",
        "answers":  [
                        [
                            "目录"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件类型有四类，分别是普通文件、____ 文件、目录文件、链接文件",
        "answers":  [
                        [
                            "设备"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "执行ls -l命令后，所显示的结果中，第一个字符为d表示____",
        "answers":  [
                        [
                            "目录"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用来存放外围设备代号文件的系统目录是____。",
        "answers":  [
                        [
                            "/dev"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用来存放与系统设置、管理相关的文件(如passwd,shadow等)的系统目录是____。",
        "answers":  [
                        [
                            "/etc"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用来存放操作系统运行时所使用的各种命令程序的系统目录是____。",
        "answers":  [
                        [
                            "/bin"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用来存放系统启动时必须读取的文件，包括系统内核，该系统目录是____。",
        "answers":  [
                        [
                            "/boot"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "chown命令可以同时修改文件的所有者和属组，用“:”或“____”分隔",
        "answers":  [
                        [
                            "."
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用于指定系统所用的DNS服务器的IP地址，还可以设置当前主机所在的域以及DNS搜寻路径等的配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/resolv.conf"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "用于保存各种网络服务名称与该网络服务所使用的协议及默认端口号的映射关系的配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/services"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，ifconfig命令加上____选项，可以显示所有的网络接口，包括启动的和未启动的",
        "answers":  [
                        [
                            "-a"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令显示或者临时设置当前主机名称",
        "answers":  [
                        [
                            "hostname"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令激活不活动的网络接口设备",
        "answers":  [
                        [
                            "ifup"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，查看本机路由表，添加、删除路由条目，设置默认网关的命令是____",
        "answers":  [
                        [
                            "route"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Centos 6.0使用的网络守护进程服务程序是____，它也被称为超级服务器",
        "answers":  [
                        [
                            "xinetd"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，添加系统账号（如centos用户）的samba账户，可以使用的命令是____",
        "answers":  [
                        [
                            "smbpasswd"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "samba的主配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/samba/smb.conf"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令查看系统当前运行的守护进程",
        "answers":  [
                        [
                            "ps"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中命令____大小写。在命令行中，可以使用____键来自动补齐命令。",
        "answers":  [
                        [
                            "区分"
                        ],
                        [
                            "Tab"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "如果要在一个命令行上输入和执行多条命令，可以使用____来分隔命令。",
        "answers":  [
                        [
                            "分号（;）",
                            "分号",
                            ";"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "要使程序以后台方式执行，只需要在要执行的命令后跟上一个____符号。",
        "answers":  [
                        [
                            "\u0026"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "____代表当前目录，也可以用 ./ 来表示；____代表上一层目录，也可以用 ../ 来表示。",
        "answers":  [
                        [
                            "."
                        ],
                        [
                            ".."
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "若文件名前多一个“.”，则代表该文件为____。可以使用____命令查看隐藏文件。",
        "answers":  [
                        [
                            "隐藏文件"
                        ],
                        [
                            "ls -a"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "一个 bash Shell 脚本的第一行是____。",
        "answers":  [
                        [
                            "#!/bin/bash"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Shell 执行脚本的方式之一：bash \u003c Shell 程序名，这种方法是利用____，使 Shell 命令解释程序的输入来自指定的 Shell 程序文件。",
        "answers":  [
                        [
                            "输入重定向（\u003c）",
                            "输入重定向",
                            "\u003c"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "[ ] 表示____测试。注意这里的空格很重要，要注意在“[”后面和“]”前面都必须要有空格。",
        "answers":  [
                        [
                            "条件"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在 Shell 中，then 和 fi 是分开的语句。如果要在同一行里面输入，则需要用____将它们隔开。",
        "answers":  [
                        [
                            "分号（;）",
                            "分号",
                            ";"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "case 行尾必须为单词 in，每个模式必须以____结束，____表示命令序列结束。",
        "answers":  [
                        [
                            ")",
                            "）"
                        ],
                        [
                            ";;"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux 操作系统是多____多任务的操作系统，它允许多个用户同时登录到系统，使用系统资源。",
        "answers":  [
                        [
                            "用户"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "Linux 系统下的用户账号分为两种：____和____。",
        "answers":  [
                        [
                            "超级用户（root）",
                            "超级用户",
                            "root"
                        ],
                        [
                            "普通用户"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "CentOS 7 中 root 用户的 UID 为____，普通用户的 UID 可以在创建时由管理员指定，如果不指定，普通用户的 UID 默认从____开始顺序编号。",
        "answers":  [
                        [
                            "0"
                        ],
                        [
                            "1000"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "在 Linux 系统中，所创建的用户账户及其相关信息（口令除外）均放在____配置文件中。",
        "answers":  [
                        [
                            "/etc/passwd"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "由于所有用户对 /etc/passwd 文件均有____权限，为了增强系统的安全性，用户经过加密之后的口令都存放在____文件中。",
        "answers":  [
                        [
                            "读（r）",
                            "读",
                            "r"
                        ],
                        [
                            "/etc/shadow"
                        ]
                    ]
    },
    {
        "type":  "fill",
        "stem":  "组群账户的信息存放在____文件中，而关于组群管理的信息（组群口令、组群成员等）则存放在____中。",
        "answers":  [
                        [
                            "/etc/group"
                        ],
                        [
                            "/etc/gshadow"
                        ]
                    ]
    }
]
};