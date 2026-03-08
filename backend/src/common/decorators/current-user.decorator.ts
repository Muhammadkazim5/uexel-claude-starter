import { createParamDecorator, ExecutionContext } from '@nestjs/common'

export interface AuthenticatedUser {
  id: string
  email: string
}

/**
 * Extracts the authenticated user from the JWT token.
 *
 * Usage:
 *   @Get('profile')
 *   @UseGuards(JwtAuthGuard)
 *   getProfile(@CurrentUser() user: AuthenticatedUser) { ... }
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const request = ctx.switchToHttp().getRequest()
    return request.user
  },
)
