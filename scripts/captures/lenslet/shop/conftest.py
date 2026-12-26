import io
import json
import zipfile

import boto3
import pytest


def allow(service):
    return json.dumps({"Version": "2012-10-17", "Statement": [{
        "Effect": "Allow", "Principal": {"Service": service}, "Action": "sts:AssumeRole"}]})


@pytest.fixture(scope="session", autouse=True)
def shop():
    ddb, iam, lam, s3 = map(boto3.client, ("dynamodb", "iam", "lambda", "s3"))
    if "orders" in ddb.list_tables()["TableNames"]:
        return
    for name in ("orders", "images"):
        ddb.create_table(TableName=name, BillingMode="PAY_PER_REQUEST",
                         KeySchema=[{"AttributeName": "id", "KeyType": "HASH"}],
                         AttributeDefinitions=[{"AttributeName": "id", "AttributeType": "S"}])
        ddb.get_waiter("table_exists").wait(TableName=name, WaiterConfig={"Delay": 1})
    role = iam.create_role(RoleName="resize-role", AssumeRolePolicyDocument=allow("lambda.amazonaws.com"))
    code = io.BytesIO()
    with zipfile.ZipFile(code, "w") as z:
        z.write("resize.py")
    fn = lam.create_function(FunctionName="resize", Runtime="python3.12", Handler="resize.handler",
                             Role=role["Role"]["Arn"], Code={"ZipFile": code.getvalue()})
    lam.get_waiter("function_active_v2").wait(FunctionName="resize", WaiterConfig={"Delay": 1})
    s3.create_bucket(Bucket="uploads")
    lam.add_permission(FunctionName="resize", StatementId="s3", Action="lambda:InvokeFunction",
                       Principal="s3.amazonaws.com", SourceArn="arn:aws:s3:::uploads")
    s3.put_bucket_notification_configuration(Bucket="uploads", NotificationConfiguration={
        "LambdaFunctionConfigurations": [{"LambdaFunctionArn": fn["FunctionArn"], "Events": ["s3:ObjectCreated:*"]}]})
