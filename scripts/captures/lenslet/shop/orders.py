import boto3

table = boto3.resource("dynamodb").Table("orders")
NEW = "attribute_not_exists(id)"


def save(order_id, total):
    key = f"order-{order_id}"
    item = {"id": key, "total": total}
    table.put_item(
        Item=item,
        ConditionExpression=NEW,
    )


def total(order_id):
    key = {"id": f"orders-{order_id}"}
    found = table.get_item(Key=key)
    return found["Item"]["total"]
