
from rest_framework import serializers
from django.utils import timezone
from datetime import date

from .models import Patient


class PatientSerializer(serializers.ModelSerializer):

    class Meta:
        model = Patient

        fields = [
            'id',
            'name',
            'age',
            'gender',
            'ward',
            'department',
            'doctor',
            'admission_date',
            'status',
            'created_at',
            'updated_at'
        ]

        read_only_fields = ['id', 'created_at', 'updated_at']

    # Validate patient name
    def validate_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Patient name is required."
            )

        if not value.replace(" ", "").isalpha():
            raise serializers.ValidationError(
                "Name should contain letters and spaces only."
            )

        return value.strip()

    # Validate age
    def validate_age(self, value):

        if value < 0 or value > 120:
            raise serializers.ValidationError(
                "Age must be between 0 and 120."
            )

        return value

    # Validate admission date
    def validate_admission_date(self, value):

        if value > timezone.localdate():
            raise serializers.ValidationError(
                "Future admission dates are not allowed."
            )

        return value

    # Validate ward
    def validate_ward(self, value):

        allowed_wards = [
            "General Ward",
            "ICU",
            "Emergency Ward",
            "Private Ward",
            "Pediatric Ward"
        ]

        if value not in allowed_wards:
            raise serializers.ValidationError(
                "Please select a valid ward."
            )

        return value

    # Validate department
    def validate_department(self, value):

        allowed_departments = [
            "Cardiology",
            "Neurology",
            "Orthopedics",
            "General Medicine",
            "Pediatrics",
            "Dermatology"
        ]

        if value not in allowed_departments:
            raise serializers.ValidationError(
                "Please select a valid department."
            )

        return value

    # Validate doctor
    def validate_doctor(self, value):

        allowed_doctors = [
            "Dr. Rajesh Kumar",
            "Dr. Priya Sharma",
            "Dr. Arjun Reddy",
            "Dr. Sneha Rao",
            "Dr. Vikram Patel",
            "Dr. Ananya Singh"
        ]

        if value not in allowed_doctors:
            raise serializers.ValidationError(
                "Please select a valid doctor."
            )

        return value
