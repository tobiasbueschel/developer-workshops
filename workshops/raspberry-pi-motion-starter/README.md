---
title: AWS-IOT - Motion Detection Tutorial
description: Build a Raspberry Pi motion detection system with a PIR sensor using Python and MQTT, sending data to the AWS-IOT platform.
tags:
  - IoT
  - Raspberry Pi
  - Python
  - MQTT
  - Sensors
  - Hardware
duration: 120 minutes
---

<div align="center">

<h1 align="center">AWS-IOT - Motion Detection Tutorial<h1>
<h5 align="center"><i>Let's build something geenius...</i></h5>

<p align="center">
  <img src="https://media.giphy.com/media/Ub3NWNmqNomU8/giphy.gif">
</p>

<p align="center">
Welcome to our this workshop :tada:

<br><br>

In the following two-hour session, you will learn how developers can use the <a href="https://developers.AWS-IOT.io">AWS-IOT Platform</a>. To do so, you will build a motion detection system using a popular <a href="https://en.wikipedia.org/wiki/Single-board_computer">single-board computer</a>.

</p>

</div>

<br>

## Raspberry Pi Motion Detection

1. [Background](#background)

- [Raspberry Pi](#raspberry-pi)
- [Sensor](#sensors)

2. [Preparing the Pi](#preparing-the-pi)
3. [Accessing the Pi's shell](#accessing-the-pis-shell)
4. [AWS-IOT Quickstart](#AWS-IOT-quickstart)

- [Register AWS-IOT API Account](#register-AWS-IOT-api-account)
- [Setup AWS-IOT project](#setup-AWS-IOT-project)
- [Create & configure IoT app](#create--configure-iot-app)

5. [Connecting the Motion Sensor](#connecting-the-motion-sensor)
6. [Connecting the LED](#connecting-the-led)
7. [Sending Data to Platform](#send-data-to-AWS-IOT)
8. [Debugging](#debugging)
9. [Glossary](#glossary)

---

## Background

### Raspberry Pi

As you know, the AWS-IOT Platform can be used with many AWS-IOT-enabled IoT devices. One of these devices is the [Raspberry Pi 3](https://www.raspberrypi.org/products/raspberry-pi-3-model-b/) - a [single-board](https://en.wikipedia.org/wiki/Single-board_computer), low-cost, high-performance computer first developed in the UK by the [Raspberry Pi Foundation](https://www.raspberrypi.org/). Not only has it helped bring the joy of electronics and computer programming to people around the world, but it has also become a staple of the maker community.

<p align="center">
 <img src="https://www.kiwi-electronics.nl/image/cache/data/products/raspberry-pi/boards/KW-1615-1-1000x667.jpg" width="600">
</p>

The Pi can be used like a normal desktop computer but instead of running on Windows or macOS it is powered by a [Debian](https://en.wikipedia.org/wiki/Debian)-based [Linux distribution](https://en.wikipedia.org/wiki/Linux_distribution) operating system called [Raspbian](https://en.wikipedia.org/wiki/Raspbian).

> Confused about Windows, macOS and Linux? Here's the difference:

<p align="center">
 <img src="http://news.softpedia.com/images/news2/Linux-and-Windows-Users-Making-Fun-of-Mac-OS-Fans-Is-the-End-of-the-World-409350-2.jpg" width="600">
</p>

The single-board computer is the ideal starting kit for any maker as it is easy to program and has connections for many USB devices and wide range of sensors.

---

### Sensors

We frequently use different types of sensors in several electrical and electronic applications, which are classified as chemical, pressure, temperature, position, force, proximity, thermal, presence, flow, optical, automotive, sound, speed, magnetic, electric, heat, fiber-optic sensors, [analog](https://en.wikipedia.org/wiki/Sensor) and [digital](https://en.wikipedia.org/wiki/Digital_sensors) sensors. A sensor can be defined as an appliance that detects changes in physical or electrical or other quantities and by this means, generally, produces an electrical or optical signal output as an acknowledgement of the change in that specific quantity.

##### PIR Sensors

In our example we will use a PIR Sensor - Pyroelectric ("Passive") InfraRed Sensors allow you to sense motion, almost always used to detect whether a human has moved in or out of the sensors range. They are small, inexpensive, low-power, easy to use and don't wear out.

<p align="center">
  <img src="https://cdn.instructables.com/FXY/EQAU/FYIZHAJN/FXYEQAUFYIZHAJN.MEDIUM.jpg?width=614">
</p>

> **TODO:**

- [ ] Watch this <a href="https://www.youtube.com/v/JIk2LCgtF20/?start=44&end=116&version=3" target="_blank">video</a> to find out how PIR sensors work.

---

## Preparing the Pi

On your table you will find the following hardware components:
![](img/hardware.png)

All these components will be used to build our motion detection system. The Raspberry Pi will serve as our computing unit helping us to read out motion data and forwarding it to the AWS-IOT Platform. The sensors, breadboard and jumper wires will be used to build up the electrical circuit and feed the Pi with data. Lastly, you will use the green LED to show whether motion data has been detected.

To get started, you first need to insert the Micro SD card into the Raspberry Pi. The card serves as the Pi's storage and therefore also hosts the operating system.

Subsequently, you can go ahead and plug in the Raspberry Pi to a power outlet.

> **TODO:**

- [ ] Insert Micro SD Card into Raspberry Pi
- [ ] Power on Raspberry Pi

---

## Accessing the Pi's shell

Before you connect sensors and LEDs to your Pi, let's make sure you have access to the Pi's [shell](<https://en.wikipedia.org/wiki/Shell_(computing)>). A shell is a user interface (maybe you remember the DOS shell?) that allows us to interact with our computer.

To connect to the Pi's shell you need to make a connection using a network protocol called [SSH](https://en.wikipedia.org/wiki/Secure_Shell). SSH is best known to allow remote control to computer systems over unsecured networks.

The interaction with the terminal window is entirely done through written commands. Hence, in order to get access to the shell of our Raspberry Pi you need to execute such a command. This is where the fun starts!

> Let's do some serious 'hacking'...<br> > ![](img/hacking.gif)

### Mac Users

> Use ssh to access your Pi via the terminal.

First you need to open the command line interface of your computer. On macOS it suffices to do the following:

- Press `cmd` + `space` to bring up `Spotlight Search`
- Type in "Terminal"
- Confirm by pressing the `enter` key

```shell
ssh pi@00.00.00.00
```

> Hereby, please replace the `00.00.00.00` with the IP address found on the back of your Raspberry Pi. <br>
> The default login for Raspbian is `pi` with the password `raspberry`.

You should now have the Raspberry Pi prompt which will be identical to the one found on the Raspberry Pi itself.

<p align="center">
 <img src="img/ssh.gif" width="600">
</p>

### WINDOWS USERS

> Use Putty to access your Pi.

Download putty [here](https://the.earth.li/~sgtatham/putty/latest/x86/putty.exe) and run it (no installation required). Configure putty as follows:

<p align="center">
 <img src="img/putty_Windows.PNG" width="400">
</p>

> Please replace the `00.00.00.00` with the IP address found on the back of your Raspberry Pi. <br>
> The default login for Raspbian is `pi` with the password `raspberry`.

You should now have the Raspberry Pi prompt which will be identical to the one found on the Raspberry Pi itself.

> **TODO:**

- [ ] Access the Pi's shell using ssh or putty

---

## AWS-IOT Quickstart

Once you have gotten access to your Raspberry Pi, you will also need to install the software that allows you to interact with the AWS-IOT Platform. Before you can use the software however, you should create a new AWS-IOT API account for yourself.

---

### Register AWS-IOT API Account

The AWS-IOT Command Line Interface ([CLI](https://en.wikipedia.org/wiki/Command-line_interface)) is used to manage AWS-IOT resources from the shell i.e. command line. For instance, you can log in to your account and manage your applications, devices, and projects.

**1. REGISTER ACCOUNT**

To register please go to the [register page](https://api.AWS-IOT.io/register), then return here.

**2. INSTALL CLI**

Before you install the CLI, please make sure that you have [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) and [Node.js 6.5](https://nodejs.org/en/) set up on your machine. In this example, the CLI will be pre-installed on your machine (i.e. the MacBook of your colleague) and it suffices to open a new terminal window and directly jump to  `3. LOGIN TO AWS-IOT`.

```shell
npm install -g https://github.com/quodio/AWS-IOT-cli.git
```

or alternatively using ssh:

```shell
npm install -g ssh://git@github.com:quodio/AWS-IOT-cli.git
```

**3. LOGIN TO AWS-IOT**

After the installation, you will have access to the `AWS-IOT` command from your shell. Now, log in using the email address and password you used when creating your AWS-IOT account:

```shell
$ AWS-IOT login
Enter your AWS-IOT credentials.
Email: user@example.com
Password:
```

When the authentication was successful, the CLI will display the following:

```
Authenticated.
```

> **TODO:**

- [ ] Register Account on [api.AWS-IOT.io/register](https://api.AWS-IOT.io/register)
- [ ] Install AWS-IOT CLI (optional)
- [ ] Login to AWS-IOT using CLI

---

### Setup AWS-IOT project

A [AWS-IOT project](https://developers.AWS-IOT.io/documentation/architecture/#projects) is the linkage between your application and IoT device. You can create and manage your project(s) using our CLI.

To connect our application to the Raspberry Pi and its sensor, your backend will need to communicate with the AWS-IOT platform. In the AWS-IOT world, this means that you first have to create a project.

**1. CREATE PROJECT**

The `AWS-IOT project create` command can be used to create a new project.

```shell
$ AWS-IOT project create
Enter a project name: motionTracker
Creating project...
```

This will create a new project on the AWS-IOT platform which is responsible for holding your [Mediation Handler](https://developers.AWS-IOT.io/documentation/architecture/#mediation-handlers) and [Pipeline Actor](https://developers.AWS-IOT.io/documentation/architecture/#pipeline-actors). In parallel the AWS-IOT CLI will clone your project repository to the current path your CLI is in. Once it has completed you should see the following:

```shell
Git repository successfully cloned.
```

**2. MEDIATION & PROCESSING PIPELINE**
With an abundant amount of data encodings for IoT devices, you need to ensure that your device speaks our language. Mediation helps to transform this data so that you can further process it in the way you want.

After we ensured that data can be read from your device by transforming it into the right format, we need to decide what to do with it, i.e. how to process it. In the AWS-IOT platform ecosystem, processing data can be done in three ways:

- Writing your own processing actors
- Using AWS-IOT's processing actors
- Embedding other 3rd-party VAS

In our Motion Detection System, we are store the data in the platform and further send it to a demo user interface.

**3. DEPLOY PROJECT**
Once the mediation and your pipeline actor is complete, you can go ahead and deploy your project (keep in mind that you will have to be in the directory of your AWS-IOT project).

```shell
$ cd project-motionTracker/
$ AWS-IOT project deploy
```

<p align="center">
 <img src="img/deploying.gif" width="400">
 <br><i>Deploying...</i>
</p>

If the deployment was successful you will see the following:

```shell
Project successfully deployed.
```

> **TODO:**

- [ ] Create AWS-IOT Project
- [ ] Create Mediation Actor
- [ ] Create Pipeline Actor
- [ ] Deploy Project

---

### Create & configure IoT app

Now that you have a [AWS-IOT account](https://developers.AWS-IOT.io/tutorial/account) and created a new [AWS-IOT project](https://developers.AWS-IOT.io/tutorial/project) you need to tell AWS-IOT about the device you plan on using.

**1. Create a thing & pair it with your account**

To allow a new device to communicate with the AWS-IOT platform you need to register a [thing](https://developers.AWS-IOT.io/documentation/architecture/#thing-registry). While doing so, you are asked to select the [Thing Type](https://developers.AWS-IOT.io/documentation/architecture/#thing-types) of your thing.

Things send all kinds of different data formats or data types and may even use certain encoding/encryption to send raw data. This is why Thing Types are used to specify the Content-Type of the raw data, so you know what kind of data your device is sending to us.

```shell
$ AWS-IOT things create
? Please choose one of the following Thing Types (Use arrow keys)
❯ xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx, json
  xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx, text
  xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx, binary

  Thing successfully created. Thing ID: xxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx. Pairing Code: xxxxxxxx
```

If you don't have any Thing Types, just create one as shown below:

```shell
$ AWS-IOT thing-types create
Enter a Thing Type name: MyThingType
Enter a Content Type: text
{ id: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  identityId: 'xxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  name: 'MyThingType',
  contentType: 'text',
  createdAt: 'XXXX-XX-XXXXX:XX:XX.XXXX',
  modifiedAt: 'XXXX-XX-XXXXX:XX:XX.XXXX' }
```

When you have successfully created your thing, you need to pair it with your AWS-IOT account by running the following command and replacing it with your pairingCode (see pairing code that you received from creating a thing).

```shell
$ AWS-IOT things pair [pairingCode]
```

After successful pairing you will see:

```shell
Thing successfully paired.
```

<br>

**2. Send a message to the AWS-IOT Platform**

To try out whether the connection is working you can send a test message from your virtual thing to the AWS-IOT platform. Hereby, please replace the Xs with your ThingTypeId (see response from creating a ThingType) and also replace the room number with your team's room number.

```shell
$ AWS-IOT things test xxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx -i 1000 -n 10 -p "this is a test" -t tutorial/rooms/1 -d demo.data.AWS-IOT.io
```

> Scroll left to see the full command.

To see whether your response has reached the platform, please have a look at the [demo dashboard](http://demo.AWS-IOT.io).

In the next steps, you will configure the breadboard, connect an LED, a motion sensor and build up the electrical circuit to send data to AWS-IOT.

> **TODO:**

- [ ] Create a new thing
- [ ] Create a new ThingType
- [ ] Test connection to AWS-IOT Platform

---

## Connecting the LED

One powerful feature of the Raspberry Pi is the row of GPIO (general purpose input/output) pins along the top edge of the board. These pins are a physical interface between the Pi and the outside world. At the simplest level, you can think of them as switches that you can turn on or off (input) or that the Pi can turn on or off (output). Of the 40 pins, 26 are GPIO pins and the others are power or ground pins (plus two ID EEPROM pins which you should not play with unless you know your stuff!)

![](https://az835927.vo.msecnd.net/sites/iot/Resources/images/PinMappings/RP2_Pinout.png)

The graphic above shows the GPIO Pin layout of the Raspberry Pi 3.

Let's draw our attention to our hardware at hand. To connect our sensor to the Raspberry Pi you will use a breadboard as this allows to prototype without the need of soldering. You should now set up your Raspberry Pi, Breadboard and PIR Sensor as laid out below.

![](img/circuit1.png)

Let's first begin by connecting an LED to the Raspberry Pi. In the next steps you will need to connect different cables and resistors to your breadboard in order to make the light turn on.

**1. CONNECT GND**

`GND` stands for ground and is the reference point in an electrical circuit from which voltages are measured, a common return path for electric current, or a direct physical connection to the Earth. You will need to connect one of the jumper wires (female-to-male) to the `GND` of the Pi and to the breadboard (see circuit below as a reference).

**2. PLACE RESISTORS ON BREADBOARD**

In electronic circuits, resistors are used to reduce current flow, adjust signal levels, to divide voltages, bias active elements, and terminate transmission lines, among other uses. We don't want our LEDs to burn-out... ;)

Place the resistors on the breadboard as shown in the graphic below.

**3. PLACE LED ON BREADBOARD**

A Light Emitting Diode (LED) is a device that allows electrical current to flow in only one direction. It includes two conductive materials, placed in contact with each other. Electricity is applied to the diode so that atoms in one material are excited to a higher energy level. That energy is then released in the form of electrons into the second material, and this release of energy creates light.

Go ahead and put your green LED onto the breadboard.

> Draw close attention to position the LED's pins correctly.

**4. CONNECT VCC**

To provide energy to the LED, please connect a wire to GPIO 3 and the breadboard of the Pi. GPIO is a generic pin on an integrated circuit or computer board whose behavior—including whether it is an input or output pin—is controllable by the user at run time. This means that we can programmatically turn the pin on or off.

If all went well your breadboard should now look like this:

![](img/circuit2_2.jpg)

If you did well, then you should now be able to write some code to turn the LED on.

**4. Turn on LED**

In order to create a new file on the command line you can use the nano text editor which can be started using the `nano on.py` command - this will also create a new file called `on.py`. Please copy the following source code into the file:

```python
import RPi.GPIO as GPIO

GPIO.setwarnings(False)
GPIO.setmode(GPIO.BOARD)
GPIO.setup(3, GPIO.OUT)

# Turn ON LED
GPIO.output(3, 0)
```

Once you have finished modifying the file use the key combination: `ctrl + o` to save it. Close Nano and go ahead and execute your code with the following command:

```shell
python on.py
```

If all went well the LED will turn on.

<p align="center">
 <img src="img/light.gif" width="200">
</p>

> Can you change your source code so that your light goes off again?

> **TODO:**

- [ ] Connect GND
- [ ] Place resistors on breadboard
- [ ] Place LED on breadboard
- [ ] Connect VCC
- [ ] Turn on LED
- [ ] Turn off LED

---

## Connecting the Motion Sensor

This was easy right? Let's now dive in a bit deeper and create our motion sensor.

> Tip: remove the protective cover of the sensor to find out where the cable should be placed.

**1. CONNECT GND**

First, go ahead and connect the `Ground` i.e. `GND` of the Raspberry Pi and the PIR Sensor as shown in the circuit below. You can use 2x male-to-female jumper wires to complete this task.

**2. CONNECT OUT**

Second, to receive the output data from the sensor you need to connect an `out` wire to the GPIO17 pin and use the breadboard to connect the remaining wire to the `out` of the sensor. The `out` will send a signal to the Raspberry Pi's GPIO to let it know whether it detected motion or not.

**3. CONNECT VCC**

Finally, we need to provide the sensor with power and thus we need to connect a wire to the VCC of the sensor and of the PI. After completing above tasks, your breadboard and Raspberry Pi should look like this:

![](img/circuit3.png)

> **TODO:**

- [ ] Connect GND
- [ ] Connect Out
- [ ] Connect VCC

---

## Send Data to AWS-IOT

After establishing access to the Pi, completing the AWS-IOT setup and configuring sensor and LED, you are ready to send data to the AWS-IOT Platform. Data transmission between sensor devices and the AWS-IOT platform is handled by a publish-subscribe-based "lightweight" messaging protocol called [MQTT (MQ Telemetry Transport)](https://en.wikipedia.org/wiki/MQTT).

It is designed for connections with remote locations where a "small code footprint" is required or the network bandwidth is limited, thereby making it suitable for IoT. The publish-subscribe messaging pattern requires a message broker. The broker is responsible for distributing messages to interested clients based on the topic of a message. Such a broker has also been implemented for AWS-IOT, which makes it very easy to send data to the platform.

**1. ESTABLISH MQTT CONNECTION**

To establish an MQTT connection, let's do some more coding...

<p align="center">
 <img src="img/coding.gif" width="500">
</p>

Please add the following source code to a file called `motion.py` in the root directory of your Raspberry Pi. After saving the file, please execute the following command `sudo pip install paho-mqtt` to receive the code's dependencies.

```python
import RPi.GPIO as GPIO
import time
import paho.mqtt.client as mqtt

GPIO.setwarnings(False)
GPIO.setmode(GPIO.BOARD)
GPIO.setup(11, GPIO.IN)         # Read output from PIR motion sensor
GPIO.setup(3, GPIO.OUT)         # LED output pin

# MQTT config
mqttc = mqtt.Client("Raspberry-Pi-1")
mqttc.connect("demo.data.AWS-IOT.io", 1883)

# Check whether motion is detected
while True:
       i=GPIO.input(11)
       if i==0:                 # When output from motion sensor is LOW
             print "No intruders",i
             mqttc.publish("tutorial/rooms/1", "OFF")
             GPIO.output(3, 0)
             time.sleep(0.1)
       elif i==1:               # When output from motion sensor is HIGH
             print "Intruders detected",i
             mqttc.publish("tutorial/rooms/1", "ON")
             GPIO.output(3, 1)
             time.sleep(0.1)
```

**2. SENDING DATA TO PLATFORM**

Hurraaaay!! We are ready to send data to the AWS-IOT platform :) Go ahead and start the script by executing the following command:

```shell
python main.py
```

You should now see the green LED light up whenever motion has been detected. Additionally, you can visit [demo.AWS-IOT.io](http://demo.AWS-IOT.io) to see the UI Dashboard that aggregates all sensor data.

Congratulations, you are now fully equipped to develop awesome IoT project using the AWS-IOT platform. We can't wait for what you might come up with.

![](img/congratulations.gif)

---

## Debugging

---

##### I cannot connect to my Raspberry Pi

Ensure the following:

- internet connection
- usage of correct IP address
- correct ssh command:
  - `ssh pi@00.00.00.00`
  - replace `00.00.00.00` with the IP address of your Pi

---

##### I cannot install `paho-mqtt`

Ensure the following:

- internet connection
- update your Raspberry Pi using the following commands:
  - `sudo apt-get update`
  - `sudo apt-get upgrade`
- correct command:
  - `sudo pip install paho-mqtt`

---

## Glossary

| Term        | Definition                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MQTT        | MQTT is a machine-to-machine (M2M)/"Internet of Things" connectivity protocol. It was designed as an extremely lightweight publish/subscribe messaging transport.                                                                                                                                                                                                                                                                                    |
| HTTP        | hypertext transfer protocol: the standard protocol for transferring hypertext documents on the World Wide Web.                                                                                                                                                                                                                                                                                                                                       |
| RESTful     | Representational state transfer (REST) or RESTful web services are one way of providing interoperability between computer systems on the Internet.                                                                                                                                                                                                                                                                                                   |
| Linux       | Linux is the best-known and most-used open source operating system. As an operating system, Linux is software that sits underneath all of the other software on a computer, receiving requests from those programs and relaying these requests to the computer’s hardware.                                                                                                                                                                           |
| Breadboard  | A breadboard also known as protoboard is a type of solderless electronic circuit building.You can build a electronic circuit on a breadboard without any soldering ! Best of all it is reusable. It was designed by Ronald J Portugal of EI Instruments Inc. in 1971.                                                                                                                                                                                |
| LED         | A light-emitting diode (LED) is a semiconductor device that emits visible light when an electric current passes through it.                                                                                                                                                                                                                                                                                                                          |
| Jumper Wire | A jump wire (also known as jumper, jumper wire, jumper cable, DuPont wire, or DuPont cable – named for one manufacturer of them) is an electrical wire or group of them in a cable with a connector or pin at each end (or sometimes without them – simply "tinned"), which is normally used to interconnect the components of a breadboard or other prototype or test circuit, internally or with other equipment or components, without soldering. |
| Resistor    | Resistors are among the most popular electronic components around because they’re simple yet versatile. One of the most common uses of a resistor is to limit the amount of current in part of a circuit. However, resistors can also be used to control the amount of voltage provided to part of a circuit and to help create timing circuits.                                                                                                     |
| SSH         | SSH, or Secure Shell, is a protocol used to securely log onto remote systems. It is the most common way to access remote Linux and Unix-like servers.                                                                                                                                                                                                                                                                                                |
| VNC         | The VNC protocol is a simple protocol for remote access to graphical user interfaces.                                                                                                                                                                                                                                                                                                                                                                |
| PIR Sensor  | A passive infrared sensor (PIR sensor) is an electronic sensor that measures infrared (IR) light radiating from objects in its field of view. They are most often used in PIR-based motion detectors.                                                                                                                                                                                                                                                |
| GPIO        | General-purpose input/output (GPIO) is a generic pin on an integrated circuit or computer board whose behavior—including whether it is an input or output pin—is controllable by the user.                                                                                                                                                                                                                                                           |
| VCC         | VCC stands for "voltage at the common collector." The letter "V" on a circuit stands for the supply voltage. The letters "CC" indicate that the supply voltage is positive or negative. If the charge is positive, its circuit is a Negative-Positive-Negative circuit, and if negative, it is a Positive-Negative-Positive circuit.                                                                                                                 |
| GND         | A ground is a direct electrical connection to the earth, a connection to a particular point in an electrical or electronic circuit, or an indirect connection that operates as the result of capacitance between wireless equipment and the earth or a large mass of conductive material.                                                                                                                                                            |
