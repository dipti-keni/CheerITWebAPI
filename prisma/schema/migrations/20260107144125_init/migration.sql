-- CreateTable
CREATE TABLE "venues" (
    "venue_id" UUID NOT NULL,
    "venue_name" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "venues_pkey" PRIMARY KEY ("venue_id")
);

-- CreateTable
CREATE TABLE "aggregation_groups" (
    "aggregationgroup_id" UUID NOT NULL,
    "event_id" UUID NOT NULL,
    "group_type" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aggregation_groups_pkey" PRIMARY KEY ("aggregationgroup_id")
);

-- CreateTable
CREATE TABLE "aggregation_items" (
    "aggregationitem_id" UUID NOT NULL,
    "aggregation_id" UUID NOT NULL,
    "submission_id" UUID NOT NULL,
    "sequence_order" INTEGER NOT NULL,

    CONSTRAINT "aggregation_items_pkey" PRIMARY KEY ("aggregationitem_id")
);

-- CreateTable
CREATE TABLE "events" (
    "event_id" UUID NOT NULL,
    "venue_id" UUID NOT NULL,
    "event_name" TEXT NOT NULL,
    "event_code" TEXT NOT NULL,
    "start_time" TIMESTAMP(3) NOT NULL,
    "end_time" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "events_pkey" PRIMARY KEY ("event_id")
);

-- CreateTable
CREATE TABLE "moderation_logs" (
    "moderationlogs_id" UUID NOT NULL,
    "submission_id" UUID NOT NULL,
    "moderation_type" TEXT NOT NULL,
    "decision" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "score" DECIMAL(65,30) NOT NULL,
    "moderated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "moderation_logs_pkey" PRIMARY KEY ("moderationlogs_id")
);

-- CreateTable
CREATE TABLE "submissions" (
    "submission_id" UUID NOT NULL,
    "event_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "cheer_type" TEXT NOT NULL,
    "media_url" TEXT NOT NULL,
    "media_name" TEXT NOT NULL,
    "media_size" DECIMAL(65,30) NOT NULL,
    "duration_seconds" INTEGER NOT NULL,
    "submission_language" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "consent_given" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "submissions_pkey" PRIMARY KEY ("submission_id")
);

-- CreateTable
CREATE TABLE "System_users" (
    "systemuser_id" UUID NOT NULL,
    "user_name" TEXT NOT NULL,
    "mobile_number" TEXT NOT NULL,
    "email_address" TEXT NOT NULL,
    "user_password" TEXT NOT NULL,
    "user_role" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "System_users_pkey" PRIMARY KEY ("systemuser_id")
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" UUID NOT NULL,
    "user_name" TEXT NOT NULL,
    "mobile_number" TEXT NOT NULL,
    "email_address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "venue_playout_queue" (
    "venueplayoutqueue_id" UUID NOT NULL,
    "venue_id" UUID NOT NULL,
    "submission_id" UUID NOT NULL,
    "play_order" INTEGER NOT NULL,
    "play_status" TEXT NOT NULL,
    "scheduled_time" TIMESTAMP(3) NOT NULL,
    "played_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "venue_playout_queue_pkey" PRIMARY KEY ("venueplayoutqueue_id")
);

-- AddForeignKey
ALTER TABLE "aggregation_groups" ADD CONSTRAINT "aggregation_groups_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "events"("event_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "events" ADD CONSTRAINT "events_venue_id_fkey" FOREIGN KEY ("venue_id") REFERENCES "venues"("venue_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "moderation_logs" ADD CONSTRAINT "moderation_logs_submission_id_fkey" FOREIGN KEY ("submission_id") REFERENCES "submissions"("submission_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "events"("event_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "venue_playout_queue" ADD CONSTRAINT "venue_playout_queue_venue_id_fkey" FOREIGN KEY ("venue_id") REFERENCES "venues"("venue_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "venue_playout_queue" ADD CONSTRAINT "venue_playout_queue_submission_id_fkey" FOREIGN KEY ("submission_id") REFERENCES "submissions"("submission_id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "users"
ADD CONSTRAINT "users_mobile_number_unique"
UNIQUE ("mobile_number");

ALTER TABLE "users"
ADD CONSTRAINT "users_email_address_unique"
UNIQUE ("email_address");

ALTER TABLE "System_users"
ADD CONSTRAINT "System_users_mobile_number_unique"
UNIQUE ("mobile_number");

ALTER TABLE "System_users"
ADD CONSTRAINT "System_users_email_address_unique"
UNIQUE ("email_address");

ALTER TABLE "venues"
ADD CONSTRAINT "venue_name_unique"
UNIQUE ("venue_name");

ALTER TABLE "events"
ADD CONSTRAINT "event_name_unique"
UNIQUE ("event_name");