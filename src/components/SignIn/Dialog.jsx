import React from "react";
import {
  Button,
  Dialog,
  DialogTrigger,
  Heading,
  Input,
  Label,
  Modal,
  TextField,
} from "react-aria-components";

const SignUpDialog = () => {
  return (
    <div>
      <DialogTrigger>
        <Button>Sign up…</Button>
        <Modal>
          <Dialog>
            <form>
              <Heading slot="title">Sign up</Heading>
              <TextField autoFocus>
                <Label>First Name</Label>
                <Input />
              </TextField>
              <TextField>
                <Label>Last Name</Label>
                <Input />
              </TextField>
              <Button slot="close" style={{ marginTop: 8 }}>
                Submit
              </Button>
            </form>
          </Dialog>
        </Modal>
      </DialogTrigger>
    </div>
  );
};

export default SignUpDialog;
