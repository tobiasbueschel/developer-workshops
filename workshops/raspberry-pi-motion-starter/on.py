import RPi.GPIO as GPIO

GPIO.setwarnings(False)
GPIO.setmode(GPIO.BOARD)
GPIO.setup(3, GPIO.OUT)

# Turn ON LED
GPIO.output(3, 0)

# Now that you have turned on the LED, what do you have to do to turn it off?
