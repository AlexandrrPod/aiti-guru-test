import { Flex } from '@/shared/ui/Flex';
import { Text } from '@/shared/ui/Text/Text';

export const AuthForm = () => {
  return (
    <Flex direction="column">
      <Text tag="h2">Добро пожаловать!</Text>
    </Flex>
  );
};

AuthForm.displayName = 'AuthForm';
