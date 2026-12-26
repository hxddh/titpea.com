import time

import boto3
import pytest

import orders


def test_photo_is_resized():
    boto3.client("s3").put_object(Bucket="uploads", Key="cat.jpg", Body=b"meow")
    time.sleep(3)
    images = boto3.resource("dynamodb").Table("images")
    assert images.get_item(Key={"id": "cat.jpg"})["Item"]["width"] == 320


def test_order_is_saved_once():
    orders.save(1041, 12)
    with pytest.raises(Exception, match="ConditionalCheckFailed"):
        orders.save(1041, 12)


def test_order_total():
    orders.save(1042, 30)
    assert orders.total(1042) == 30
