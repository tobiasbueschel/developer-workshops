import RPi.GPIO as GPIO
import time
import paho.mqtt.client as mqtt

GPIO.setwarnings(False)
GPIO.setmode(GPIO.BOARD)
GPIO.setup(11, GPIO.IN)         # Read output from PIR motion sensor
GPIO.setup(3, GPIO.OUT)         # LED output pin

# MQTT config
mqttc = mqtt.Client("Raspberry-Pi-1")
mqttc.connect("demo.data.geeny.io", 1883)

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
