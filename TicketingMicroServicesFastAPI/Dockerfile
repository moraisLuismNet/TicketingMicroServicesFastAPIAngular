FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Install all microservice dependencies (each service keeps its own requirements.txt)
COPY UsersMicroService/requirements.txt /tmp/reqs/users.txt
COPY TicketsMicroService/requirements.txt /tmp/reqs/tickets.txt
COPY NotificationsMicroService/requirements.txt /tmp/reqs/notifications.txt
COPY AuditLogsMicroService/requirements.txt /tmp/reqs/auditlogs.txt

RUN pip install --no-cache-dir --retries 10 --timeout 120 \
    -r /tmp/reqs/users.txt \
    -r /tmp/reqs/tickets.txt \
    -r /tmp/reqs/notifications.txt \
    -r /tmp/reqs/auditlogs.txt \
    && rm -rf /tmp/reqs

COPY . .

EXPOSE 8001 8002 8003 8004