import React, { Component } from 'react';

class UserDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true
    };
  }

  componentDidMount() {
    this.fetchUserDetail();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUserDetail();
    }
  }

  fetchUserDetail = async () => {
    const { userId } = this.props;
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      const data = await response.json();
      this.setState({ user: data, loading: false });
    } catch (error) {
      console.error('Erreur lors du chargement des détails:', error);
      this.setState({ loading: false });
    }
  };

  render() {
    const { user, loading } = this.state;
    const { onBack } = this.props;

    if (loading) {
      return <div>Chargement...</div>;
    }

    if (!user) {
      return <div>Utilisateur non trouvé</div>;
    }

    return (
      <div>
        <h1>Annuaire d'utilisateurs</h1>
        
        <button onClick={onBack}>
          Retour à la liste
        </button>

        <div>
          <h2>{user.name}</h2>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Téléphone:</strong> {user.phone}</p>
          <p><strong>Site:</strong> {user.website}</p>
          <p><strong>Société:</strong> {user.company?.name}</p>
        </div>
      </div>
    );
  }
}

export default UserDetail;