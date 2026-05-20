import { Field, GraphQLISODateTime, InputType } from "type-graphql";

@InputType()
export class CreateTransactionInput {
  @Field(() => String)
  type!: string;

  @Field(() => String)
  description!: string;

  @Field(() => String)
  amount!: string;

  @Field(() => String)
  categoryId!: string;

  @Field(() => GraphQLISODateTime)
  date!: Date;
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => String)
  id!: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  type?: string;

  @Field(() => String, { nullable: true })
  amount?: string;

  @Field(() => String, { nullable: true })
  categoryId?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  date?: Date;
}
