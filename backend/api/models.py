from django.db import models

class Your_Model(models.Model):
    title=models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to='profile_pics/') 
    c_price = models.DecimalField(max_digits=10, decimal_places=2 , default=0)
    t_price = models.DecimalField(max_digits=10, decimal_places=2, default = 0)

    def __str__(self):
        return self.title