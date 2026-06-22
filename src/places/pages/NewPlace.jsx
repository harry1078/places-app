import { useCallback } from "react";
import Input from "../../shared/components/FormElements/Input";
import { VALIDATOR_MAXLENGTH, VALIDATOR_REQUIRE } from "../../util/validators";
import "./NewPlace.css";
const NewPlace = () => {
  const titleInputHandler = useCallback((id, value, isValid) => {}, []);
  const descInputHandler = useCallback((id, value, isValid) => {}, []);
  return (
    <form action="" className="place-form">
      <Input
        id="title"
        element="input"
        type="text"
        label="Title"
        validators={[VALIDATOR_REQUIRE()]}
        errorText="Please enter a valid title"
        onInput={titleInputHandler}
      />
      <Input
        id="description"
        element="textarea"
        label="Description"
        validators={[VALIDATOR_MAXLENGTH(5)]}
        errorText="Please enter a valid description (at least 5 characters)."
        onInput={descInputHandler}
      />
    </form>
  );
};

export default NewPlace;
