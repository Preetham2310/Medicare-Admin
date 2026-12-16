
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator, RegexValidator
from django.core.exceptions import ValidationError
from django.utils import timezone


class Patient(models.Model):

    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    STATUS_CHOICES = [
        ('Admitted', 'Admitted'),
        ('Discharged', 'Discharged'),
    ]

    name = models.CharField(
        max_length=100,
        validators=[
            RegexValidator(
                regex=r'^[A-Za-z ]+$',
                message="Name should contain letters and spaces only."
            )
        ]
    )

    age = models.PositiveIntegerField(
        validators=[
            MinValueValidator(0),
            MaxValueValidator(120)
        ]
    )

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES
    )

    WARD_CHOICES = [
        ('General Ward', 'General Ward'),
        ('ICU', 'ICU'),
        ('Emergency Ward', 'Emergency Ward'),
        ('Private Ward', 'Private Ward'),
        ('Pediatric Ward', 'Pediatric Ward'),
    ]

    DEPARTMENT_CHOICES = [
        ('Cardiology', 'Cardiology'),
        ('Neurology', 'Neurology'),
        ('Orthopedics', 'Orthopedics'),
        ('General Medicine', 'General Medicine'),
        ('Pediatrics', 'Pediatrics'),
        ('Dermatology', 'Dermatology'),
    ]

    DOCTOR_CHOICES = [
        ('Dr. Rajesh Kumar', 'Dr. Rajesh Kumar'),
        ('Dr. Priya Sharma', 'Dr. Priya Sharma'),
        ('Dr. Arjun Reddy', 'Dr. Arjun Reddy'),
        ('Dr. Sneha Rao', 'Dr. Sneha Rao'),
        ('Dr. Vikram Patel', 'Dr. Vikram Patel'),
        ('Dr. Ananya Singh', 'Dr. Ananya Singh'),
    ]

    ward = models.CharField(
        max_length=50,
        choices=WARD_CHOICES
    )

    department = models.CharField(
        max_length=100,
        choices=DEPARTMENT_CHOICES
    )

    doctor = models.CharField(
        max_length=100,
        choices=DOCTOR_CHOICES
    )


    admission_date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Admitted'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def clean(self):
        super().clean()

        if self.admission_date and self.admission_date > timezone.localdate():
            raise ValidationError({
                'admission_date': 'Future admission dates are not allowed.'
            })

    def __str__(self):
        return self.name
