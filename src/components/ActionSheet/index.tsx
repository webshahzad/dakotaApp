import React from 'react';
import { Actionsheet, useDisclose, Box } from 'native-base';

interface IActionSheet {
  children: JSX.Element;
  isOpen: boolean;
  onClose: () => void;
}

function BottomActionSheet(props: IActionSheet) {
  const { children, isOpen, onClose } = props;
  const {
    isOpen: internalIsOpen,
    onOpen,
    onClose: internalOnClose,
  } = useDisclose();

  React.useEffect(() => {
    if (isOpen) {
      onOpen();
    } else {
      internalOnClose();
    }
  }, [isOpen, onOpen, internalOnClose]);
  return (
    <>
      <Actionsheet isOpen={internalIsOpen} onClose={onClose} size="full">
        <Actionsheet.Content>
          <Box w='100%' h='100%'>
            {children}
          </Box>
        </Actionsheet.Content>
      </Actionsheet>
    </>
  );
}

export default BottomActionSheet;
