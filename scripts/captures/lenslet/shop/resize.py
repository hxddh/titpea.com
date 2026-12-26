import boto3

images = boto3.resource("dynamodb").Table("images")


def handler(event, context):
    for record in event["Records"]:
        key = record["s3"]["object"]["key"]
        images.put_item(Item={"id": key, "width": 320})
