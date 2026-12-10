import { HttpClient, httpResource } from '@angular/common/http';
import { Service, computed, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { spaceRole } from '../../constants/roles';
import { SpaceResponse, SpaceResponseWithDetails, spaceRequest } from '../../models/space';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../user/user.service';

@Service()
export class SpaceService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private userService = inject(UserService);

  private spacesResource = httpResource<SpaceResponse[]>(() =>
    this.authService.isSessionRestored() && this.authService.isLoggedIn()
      ? `${environment.apiUrl}/space`
      : undefined,
  );

  spaceResource(spaceId: () => string | null | undefined) {
    return httpResource<SpaceResponseWithDetails>(() => ({
      url: `${environment.apiUrl}/space/${spaceId()}`,
      withCredentials: true,
    }));
  }

  private readonly currentSpaceResource = httpResource<SpaceResponseWithDetails>(() => {
    const spaceId = this.actualSpace()?.spaceId;
    return spaceId
      ? { url: `${environment.apiUrl}/space/${spaceId}`, withCredentials: true }
      : undefined;
  });

  readonly currentRole = computed<spaceRole | undefined>(() => {
    const userId = this.userService.user()?.id;
    const members = this.currentSpaceResource.value()?.members ?? [];

    return members.find((member) => member.userId === userId)?.role;
  });

  readonly spaces = computed(() => this.spacesResource.value() ?? []);

  readonly isLoading = this.spacesResource.isLoading;

  readonly error = this.spacesResource.error;

  readonly isReady = computed(
    () => !this.isLoading() && !this.error() && this.spacesResource.value() !== undefined,
  );

  readonly lastVisitedSpace = computed(() => {
    const lastVisitedSpaceId = this.userService.user()?.lastVisitedSpace;

    return this.spaces().find((space) => space.spaceId === lastVisitedSpaceId);
  });

  readonly actualSpace = computed(() => {
    return this.lastVisitedSpace() ?? this.spaces()[0];
  });

  refresh() {
    this.spacesResource.reload();
  }

  getSpace(spaceId: string) {
    return this.http.get(environment.apiUrl + '/space/' + spaceId, {
      credentials: "include",
    });
  }

  createSpace(spaceRequest: spaceRequest): Observable<SpaceResponseWithDetails> {
    return this.http.post<SpaceResponseWithDetails>(environment.apiUrl + '/space', spaceRequest, {
      credentials: "include",
    });
  }

  updateSpace(spaceId: string, spaceRequest: spaceRequest): Observable<SpaceResponseWithDetails> {
    return this.http.patch<SpaceResponseWithDetails>(
      environment.apiUrl + '/space/' + spaceId,
      spaceRequest,
      {
        credentials: "include",
      },
    );
  }

  deleteSpace(spaceId: string): Observable<void> {
    return this.http.delete<void>(environment.apiUrl + '/space/' + spaceId, {
      credentials: "include",
    });
  }
}
