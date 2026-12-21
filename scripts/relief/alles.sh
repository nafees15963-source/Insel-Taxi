export K=1.22
env AZ=62 EL=42 DIST=4300 OFF=-420,-150 FOV=22 GS=4.5 SPP=120 RES=2400x1360 python -W ignore stadt.py hell-breit.png
env AZ=6 EL=44 DIST=5600 OFF=-40,740 FOV=26 GS=4.5 SPP=120 RES=1032x2112 python -W ignore stadt.py hell-hoch.png
python autos.py bus hell-bus 1500 788 200; python autos.py suv hell-suv 1500 788 200
LL=1 COL=.3,.27,.2 RO=.8 K=2.3 KC=62,60,56 RES=1740x2000 SPP=110 STEP=1 python deutschland.py hell-de
echo allesfertig
